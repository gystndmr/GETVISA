import { v4 as uuidv4 } from "uuid";
import { sign, verifySignature } from "../utils/sign";
import { toFormUrlEncoded, fromFormUrlEncoded } from "../utils/form";

interface PaytriotSalePayload {
  amountMinor: number;
  cardNumber: string;
  cardExpiryMonth: string;
  cardExpiryYear: string;
  cardCVV: string;
  orderRef?: string;
  transactionUnique?: string;
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  customerAddress?: string;
  customerPostCode?: string;
  customerIPAddress: string;
  statementNarrative1?: string;
  statementNarrative2?: string;
  threeDSMD?: string;
  threeDSPaRes?: string;
}

interface PaytriotResponse {
  status: "success" | "3ds_required" | "error";
  xref?: string;
  authorisationCode?: string;
  amountReceived?: string;
  responseMessage?: string;
  acsUrl?: string;
  md?: string;
  paReq?: string;
  termUrl?: string;
  code?: number;
  message?: string;
}

export class PaytriotClient {
  private gatewayUrl: string;
  private merchantId: string;
  private signatureKey: string;
  private countryCode: string;
  private currencyCode: string;
  private timeout: number;
  private termUrl: string;

  constructor() {
    // Direct Paytriot gateway
    this.gatewayUrl = "https://gateway.paytriot.co.uk/direct";
    this.merchantId = "281927";
    this.signatureKey = "TempKey123Paytriot";
    this.countryCode = "826";
    this.currencyCode = "840";
    this.timeout = 30000;
    
    // 3DS callback URL - where ACS will redirect after authentication
    const baseUrl = process.env.REPLIT_DOMAINS 
      ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}`
      : 'http://localhost:5000';
    this.termUrl = `${baseUrl}/api/paytriot/3ds-callback`;
    
    console.log('[Paytriot] Gateway initialized');
    console.log('[Paytriot] 3DS TermUrl:', this.termUrl);
  }

  async sale(payload: PaytriotSalePayload): Promise<PaytriotResponse> {
    const {
      amountMinor,
      cardNumber,
      cardExpiryMonth,
      cardExpiryYear,
      cardCVV,
      orderRef,
      transactionUnique,
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      customerPostCode,
      customerIPAddress,
      statementNarrative1,
      statementNarrative2,
      threeDSMD,
      threeDSPaRes,
    } = payload;

    if (!amountMinor || typeof amountMinor !== "number" || amountMinor <= 0) {
      throw new Error("Invalid amountMinor: must be a positive number");
    }

    // 🔴 DEĞİŞİKLİK 2: customerIPAddress zorunlu kontrolü
    if (!customerIPAddress) {
      throw new Error("customerIPAddress is required for Cloudflare Worker");
    }

    const fields: Record<string, any> = {
      merchantID: this.merchantId,
      action: "SALE",
      type: "1",
      countryCode: this.countryCode,
      currencyCode: this.currencyCode,
      amount: String(amountMinor),
      orderRef: orderRef || `ORD-${Date.now()}-${uuidv4().slice(0, 8)}`,
      transactionUnique: transactionUnique || uuidv4(),
      customerIPAddress: customerIPAddress, // ✅ Zaten var, sadece emin olun
    };

    // Only include card fields if not doing 3DS completion
    // (3DS completion uses MD to reference original transaction)
    if (!threeDSMD && !threeDSPaRes) {
      fields.cardNumber = cardNumber;
      const expiryYear = cardExpiryYear ? cardExpiryYear.slice(-2) : "";
      fields.cardExpiryDate = `${cardExpiryMonth}${expiryYear}`;
      fields.cardCVV = cardCVV;
    }

    if (customerName) fields.customerName = customerName;
    if (customerEmail) fields.customerEmail = customerEmail;
    if (customerPhone) fields.customerPhone = customerPhone;

    if (threeDSMD) fields.threeDSMD = threeDSMD;
    if (threeDSPaRes) fields.threeDSPaRes = threeDSPaRes;

    const signature = sign(fields, this.signatureKey);
    fields.signature = signature;

    console.log("[Paytriot] 🔐 REQUEST DETAILS:");
    console.log("[Paytriot] Gateway URL:", this.gatewayUrl);
    console.log("[Paytriot] Customer IP:", customerIPAddress);
    console.log("[Paytriot] Request fields:", JSON.stringify(fields, null, 2));
    console.log("[Paytriot] Calculated signature:", signature);
    console.log(
      "[Paytriot] Sending form-urlencoded request via Cloudflare Worker",
    );

    const formBody = toFormUrlEncoded(fields);
    console.log("[Paytriot] Form body:", formBody);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), this.timeout);

      const response = await fetch(this.gatewayUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      console.log("[Paytriot] 📥 RESPONSE DETAILS:");
      console.log(
        "[Paytriot] HTTP Status:",
        response.status,
        response.statusText,
      );
      console.log(
        "[Paytriot] Response headers:",
        Object.fromEntries(response.headers.entries()),
      );

      const responseText = await response.text();
      console.log(
        "[Paytriot] Raw response (first 1000 chars):",
        responseText.substring(0, 1000),
      );

      let responseData: Record<string, any>;
      try {
        responseData = JSON.parse(responseText);
      } catch (e) {
        responseData = fromFormUrlEncoded(responseText);
      }

      console.log(
        "[Paytriot] Response data:",
        JSON.stringify(responseData, null, 2),
      );

      // Check for proxy/worker errors
      if (
        responseData["Internal Worker Error"] !== undefined ||
        responseData["error"] !== undefined
      ) {
        const errorMessage =
          responseData["Internal Worker Error"] ||
          responseData["error"] ||
          "Unknown proxy error";
        console.error("[Paytriot] Proxy/Worker error detected:", errorMessage);
        throw new Error(
          `Payment gateway error: ${errorMessage || "Proxy internal error"}`,
        );
      }

      // CRITICAL: Only verify signature on SUCCESS responses (responseCode = 0)
      // Error/declined responses may have signature but calculated differently
      const receivedSignature = responseData.signature;
      const responseCode = parseInt(responseData.responseCode, 10);

      if (receivedSignature && responseCode === 0) {
        // Verify signature only for successful responses
        const computedSignature = sign(responseData, this.signatureKey);

        console.log("[Paytriot] Received signature:", receivedSignature);
        console.log("[Paytriot] Computed signature:", computedSignature);

        if (
          !verifySignature(responseData, this.signatureKey, receivedSignature)
        ) {
          console.error("[Paytriot] Signature verification failed!");
          console.error(
            "[Paytriot] Response fields:",
            Object.keys(responseData),
          );
          throw new Error("Response signature verification failed");
        }

        console.log("[Paytriot] ✅ Signature verification passed");
      } else {
        console.log(
          `[Paytriot] ⚠️ Skipping signature verification (responseCode: ${responseCode})`,
        );
      }

      return this.normalizeResponse(responseData);
    } catch (error: any) {
      if (error.name === "AbortError") {
        throw new Error("Request timeout");
      }
      throw error;
    }
  }

  private normalizeResponse(
    responseData: Record<string, string>,
  ): PaytriotResponse {
    const responseCode = parseInt(responseData.responseCode, 10);

    if (responseCode === 0) {
      return {
        status: "success",
        xref: responseData.xref,
        authorisationCode: responseData.authorisationCode,
        amountReceived: responseData.amountReceived,
        responseMessage: responseData.responseMessage || "Payment successful",
      };
    }

    if (responseCode === 65802) {
      return {
        status: "3ds_required",
        acsUrl: responseData.threeDSACSURL,
        md: responseData.threeDSMD,
        paReq: responseData.threeDSPaReq,
        termUrl: this.termUrl,
      };
    }

    if (responseCode === 65540) {
      return {
        status: "error",
        code: responseCode,
        message: "Forbidden: server IP not whitelisted",
      };
    }

    // Get user-friendly error message
    const errorMessage = this.getUserFriendlyError(responseData);

    return {
      status: "error",
      code: responseCode,
      message: errorMessage,
    };
  }

  private getUserFriendlyError(responseData: Record<string, string>): string {
    const responseCode = parseInt(responseData.responseCode, 10);
    const acquirerCode = responseData.acquirerResponseCode;
    const acquirerMessage = responseData.acquirerResponseMessage || "";

    // Paytriot Gateway Error Codes (65536-66559)
    const payriotErrors: Record<number, string> = {
      65539: "Invalid merchant credentials",
      65541: "Transaction not allowed in current state",
      65542: "Card details mismatch - please try again",
      65544: "Invalid payment information",
      65545: "Merchant account suspended - contact support",
      65546: "Currency not supported",
      65548: "System error - please try again",
      65554: "Duplicate transaction detected",
      65561: "Card type not supported",
      65566: "Test card used on live system",
      65567: "Card issuing country not supported",
    };

    // ISO 8583 Standard Acquirer Response Codes (0-99)
    const acquirerErrors: Record<string, string> = {
      "01": "Please contact your bank for authorization",
      "02": "Please contact your bank for authorization",
      "04": "Card declined - please use another card",
      "05": "Card declined by bank - please use another card",
      "12": "Invalid transaction - please check card details",
      "13": "Invalid amount - please check payment amount",
      "14": "Invalid card number - please check your card",
      "15": "Invalid card issuer",
      "25": "Cannot process at this time - please try again later",
      "30": "Format error - please try again",
      "41": "Lost card - please contact your bank",
      "43": "Stolen card - please contact your bank",
      "51": "Insufficient funds - please check your balance",
      "54": "Card expired - please use a valid card",
      "55": "Incorrect PIN - please try again",
      "57": "Transaction not permitted for this card",
      "58": "Transaction not permitted - contact your bank",
      "61": "Exceeds withdrawal limit",
      "62": "Restricted card - contact your bank",
      "65": "Exceeds transaction limit",
      "75": "PIN entry attempts exceeded",
      "76": "Invalid account",
      "78": "Card not activated",
      "79": "Invalid card lifecycle state",
      "82": "Incorrect CVV - please check security code",
      "83": "Cannot verify PIN",
      "85": "Card OK but transaction declined",
      "91": "Bank system unavailable - please try again",
      "92": "Unable to route transaction",
      "93": "Transaction violation",
      "94": "Duplicate transaction",
      "96": "System error - please try again later",
    };

    // Check Paytriot gateway errors first
    if (payriotErrors[responseCode]) {
      return payriotErrors[responseCode];
    }

    // Check acquirer errors (bank-specific)
    if (acquirerCode && acquirerErrors[acquirerCode]) {
      return acquirerErrors[acquirerCode];
    }

    // Standard Paytriot codes (1-99)
    if (responseCode === 2) {
      return "Please contact your bank for authorization";
    }
    if (responseCode === 4) {
      return "Card declined - please use another card";
    }
    if (responseCode === 5) {
      return "Card declined by bank - please use another card";
    }
    if (responseCode === 30) {
      return acquirerMessage || "Payment failed - please try again";
    }

    // Fallback: Use response message or generic error
    return (
      responseData.responseMessage ||
      acquirerMessage ||
      "Payment failed - please check your card details and try again"
    );
  }
}
