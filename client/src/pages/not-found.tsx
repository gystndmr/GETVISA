import { Card, CardContent } from "@/components/ui/card";
import { Home, Code, Mail } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      <Card className="w-full max-w-md mx-4 bg-white shadow-xl">
        <CardContent className="pt-8 pb-8 text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-purple-600 text-4xl">🔍</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Sayfa Bulunamadı</h1>
            <p className="text-gray-600">
              Aradığınız sayfa mevcut değil. Lütfen ana sayfaya dönün veya bizimle iletişime geçin.
            </p>
          </div>

          <div className="space-y-3">
            <Link href="/">
              <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">
                <Home className="w-4 h-4 mr-2" />
                Ana Sayfaya Dön
              </Button>
            </Link>
            
            <div className="text-center pt-4 border-t">
              <p className="text-sm text-gray-500 mb-3">Yardıma mı ihtiyacınız var?</p>
              <div className="space-y-2">
                <div className="flex items-center justify-center text-purple-600">
                  <Mail className="w-4 h-4 mr-2" />
                  <span className="font-semibold">info@digistudio.com.tr</span>
                </div>
                <div className="flex items-center justify-center text-purple-600">
                  <Code className="w-4 h-4 mr-2" />
                  <span className="font-semibold">+90 (212) 555-0178</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
