import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard, Lock, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function PaymentForm() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Get payment data from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const applicationNumber = urlParams.get('applicationNumber') || '';
  const amount = parseFloat(urlParams.get('amount') || '0');
  const customerName = urlParams.get('customerName') || '';
  const customerEmail = urlParams.get('customerEmail') || '';
  const customerPhone = urlParams.get('customerPhone') || '';

  const [cardNumber, setCardNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvv, setCvv] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!applicationNumber || !amount || amount <= 0) {
      console.error('[Payment Form] Invalid params:', { applicationNumber, amount });
      toast({
        title: "Invalid Payment Link",
        description: "Missing payment information. Redirecting...",
        variant: "destructive",
      });
      setTimeout(() => setLocation("/insurance"), 3000);
    } else {
      console.log('[Payment Form] Valid params loaded:', { applicationNumber, amount, customerName });
    }
  }, [applicationNumber, amount, customerName, setLocation, toast]);

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\D/g, "");
    const formatted = cleaned.replace(/(.{4})/g, "$1 ").trim();
    return formatted.slice(0, 19);
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 4);
    setCvv(value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const cleanCardNumber = cardNumber.replace(/\s/g, "");

    if (cleanCardNumber.length < 13 || cleanCardNumber.length > 19) {
      toast({
        title: "Invalid Card Number",
        description: "Please enter a valid card number",
        variant: "destructive",
      });
      return;
    }

    if (!expiryMonth || !expiryYear) {
      toast({
        title: "Invalid Expiry Date",
        description: "Please select expiry month and year",
        variant: "destructive",
      });
      return;
    }

    if (cvv.length < 3) {
      toast({
        title: "Invalid CVV",
        description: "Please enter a valid CVV code",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      const amountMinor = Math.round(amount * 100);

      const response = await fetch("/api/paytriot/sale", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amountMinor,
          cardNumber: cleanCardNumber,
          cardExpiryMonth: expiryMonth,
          cardExpiryYear: expiryYear,
          cardCVV: cvv,
          orderRef: applicationNumber || `TMP-${Date.now()}`,
          transactionUnique: applicationNumber
            ? `${applicationNumber}-${Date.now()}`
            : `TXN-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
          customerName: customerName || "",
          customerEmail: customerEmail || "",
          customerPhone: customerPhone || "",
          customerIPAddress: "",
        }),
      });

      const data = await response.json();

      if (data.status === "success") {
        toast({
          title: "Payment Successful!",
          description: `Transaction completed. Reference: ${data.xref}`,
        });
        setTimeout(() => setLocation("/"), 2000);
      } else if (data.status === "3ds_required") {
        window.location.href = data.acsUrl;
      } else {
        toast({
          title: "Payment Failed",
          description: data.message || "Payment could not be processed",
          variant: "destructive",
        });
      }
    } catch (error: any) {
      toast({
        title: "Payment Error",
        description: error.message || "An error occurred during payment",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 20 }, (_, i) => currentYear + i);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <Button
            variant="ghost"
            onClick={() => setLocation("/insurance")}
            className="mb-6"
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Insurance
          </Button>

          <Card className="shadow-xl border-2">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <CardTitle className="flex items-center gap-2 text-2xl">
                <CreditCard className="w-6 h-6" />
                Secure Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <p className="text-sm text-gray-600 mb-1">Application:</p>
                <p className="font-semibold text-lg" data-testid="text-application-number">{applicationNumber}</p>
                <p className="text-sm text-gray-600 mt-3 mb-1">Amount:</p>
                <p className="font-bold text-2xl text-blue-600" data-testid="text-amount">${amount.toFixed(2)}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    value={cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="4938 4606 6091 0308"
                    maxLength={19}
                    required
                    data-testid="input-card-number"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="month">Month</Label>
                    <Select value={expiryMonth} onValueChange={setExpiryMonth} required>
                      <SelectTrigger id="month" data-testid="select-month">
                        <SelectValue placeholder="MM" />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 12 }, (_, i) => {
                          const month = (i + 1).toString().padStart(2, "0");
                          return (
                            <SelectItem key={month} value={month}>
                              {month}
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="year">Year</Label>
                    <Select value={expiryYear} onValueChange={setExpiryYear} required>
                      <SelectTrigger id="year" data-testid="select-year">
                        <SelectValue placeholder="YYYY" />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year} value={year.toString()}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      type="password"
                      value={cvv}
                      onChange={handleCvvChange}
                      placeholder="•••"
                      maxLength={4}
                      required
                      data-testid="input-cvv"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-600 bg-gray-50 p-3 rounded">
                  <Lock className="w-4 h-4" />
                  Your payment is secured with 256-bit SSL encryption
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-lg py-6"
                  disabled={isProcessing}
                  data-testid="button-pay"
                >
                  {isProcessing ? "Processing..." : `Pay $${amount.toFixed(2)}`}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
