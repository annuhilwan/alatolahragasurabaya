// app/page.tsx
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Header from "@/components/header";
import ProductGallery from "@/components/product-gallery";
import { MapPin, Phone, Globe, Star, Clock, ShoppingCart, Dumbbell } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <Header />

      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 via-purple-700 to-pink-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-6xl mx-auto px-6 py-16 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
                Toko Alat Fitness & Olahraga Terlengkap di Surabaya
              </h2>
              <p className="max-w-2xl mb-6 text-lg drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
                Spesialis alat fitness import & lokal untuk gym, home gym, dan
                kebutuhan olahraga profesional.
              </p>

              <div className="mt-4 flex items-center gap-3 bg-white/25 backdrop-blur-md rounded-full px-4 py-2 w-fit shadow-lg">
                <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                <span className="font-semibold text-white">5.0</span>
                <span className="text-white">(54 reviews)</span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href="https://wa.me/628113402009" target="_blank">
                  <Button className="flex gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                    <ShoppingCart className="w-4 h-4" /> WhatsApp
                  </Button>
                </a>
                <Button className="bg-green text-black hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 font-semibold">
                  Hubungi Kami
                </Button>
              </div>
            </div>

            <div className="hidden md:flex w-56 h-56 items-center justify-center bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl border border-white/30 relative" aria-hidden>
              <Dumbbell className="w-24 h-24 text-white/90 animate-float-slow" />
            </div>
          </div>
        </div>
      </section>

      {/* Main */}
      <main className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-6">
        {/* Info */}
        <Card className="md:col-span-2 rounded-2xl shadow-xl border-2 border-purple-100 hover:shadow-2xl transition-shadow">
          <CardContent className="p-6 space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Informasi Toko</h3>

            <div className="flex gap-3 items-start text-sm group">
              <MapPin className="w-5 h-5 mt-1 text-purple-600 group-hover:text-pink-500 transition-colors" />
              <p className="text-black">
                The Royal Crown Palace, RA No.36, Kp. Baru, Tambakoso, Kec. Waru,
                Kabupaten Sidoarjo, Jawa Timur<br />
                <span className="text-gray-600">
                  Located in: The Royal Crown Palace (Sipoa Group)
                </span>
              </p>
            </div>

            <div className="flex gap-3 items-center text-sm group">
              <Clock className="w-5 h-5 text-orange-500 group-hover:text-orange-600 transition-colors" />
              <span className="text-red-600 font-medium">
                Closed · Opens 9.00 am
              </span>
            </div>

            <div className="flex gap-3 items-center text-sm group">
              <Phone className="w-5 h-5 text-green-600 group-hover:text-green-700 transition-colors" />
              <span className="font-medium text-black">0811-3402-009</span>
            </div>

            <div className="flex gap-3 items-center text-sm group">
              <Globe className="w-5 h-5 text-blue-600 group-hover:text-blue-700 transition-colors" />
              <a
                href="https://importiralatfitnesssurabaya.com"
                target="_blank"
                className="text-blue-600 hover:text-purple-600 hover:underline font-medium transition-colors"
              >
                importiralatfitnesssurabaya.com
              </a>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {['In-store shopping', 'In-store pick-up', 'Delivery'].map(
                (s) => (
                  <span
                    key={s}
                    className="px-3 py-1 text-xs bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 rounded-full font-medium hover:from-purple-200 hover:to-blue-200 transition-all"
                  >
                    ✓ {s}
                  </span>
                )
              )}
            </div>
          </CardContent>
        </Card>

        {/* Map */}
        <Card className="rounded-2xl shadow-xl border-2 border-blue-100 overflow-hidden hover:shadow-2xl transition-shadow">
          <iframe
            title="Google Maps"
            src="https://www.google.com/maps?q=Tambakoso%20Sidoarjo&output=embed"
            className="w-full h-64 border-0"
            loading="lazy"
          />
        </Card>
      </main>

      {/* Product gallery */}
      <ProductGallery />


      {/* Footer */}
      <footer className="bg-gradient-to-r from-purple-900 via-blue-900 to-purple-900 border-t border-purple-700">
        <div className="max-w-6xl mx-auto px-6 py-8 text-center">
          <p className="text-white text-sm font-medium">
            © {new Date().getFullYear()} Alat Olahraga Surabaya · Produksiweb
          </p>
          <p className="text-purple-300 text-xs mt-2">
            Your Trusted Fitness Equipment Partner in Surabaya
          </p>
        </div>
      </footer>
    </div>
  );
}
