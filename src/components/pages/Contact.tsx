import ContactForm from "../features/ContactForm";
import { MapPin, Phone, Mail, Clock, Scissors } from 'lucide-react';

export default function Contact() {
  return (
    <div className="py-16 bg-gradient-to-b from-amber-50 to-amber-100 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-gradient-to-br from-amber-700 to-amber-800 rounded-2xl shadow-lg">
              <Scissors className="w-12 h-12 text-amber-50" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-amber-900">
            Atölye İletişim
          </h1>
          <p className="text-xl md:text-2xl text-amber-800 max-w-3xl mx-auto leading-relaxed">
            Özel sipariş talepleriniz, atölye ziyareti veya sorularınız için bizimle iletişime geçin. Deneyimli zanaatkarlarımız size yardımcı olmaktan mutluluk duyar.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="order-2 lg:order-1">
            <ContactForm />
          </div>
          
          {/* Contact Info */}
          <div className="order-1 lg:order-2">
            <div className="bg-gradient-to-br from-amber-800 to-amber-900 p-8 rounded-3xl shadow-xl">
              <h2 className="text-3xl font-serif font-semibold mb-8 text-amber-50">Atölye Bilgileri</h2>
              
              <div className="space-y-6 mb-10">
                <div className="flex items-start group">
                  <div className="p-3 bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl mr-4 group-hover:scale-110 transition-transform shadow-md">
                    <MapPin className="h-6 w-6 text-amber-50" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-200 mb-1">Atölye Adresi</h3>
                    <p className="text-amber-100 leading-relaxed">Zanaatkarlar Mahallesi, El Sanatları Sokak No:12<br />Beyoğlu / İstanbul</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="p-3 bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl mr-4 group-hover:scale-110 transition-transform shadow-md">
                    <Phone className="h-6 w-6 text-amber-50" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-200 mb-1">Telefon</h3>
                    <p className="text-amber-100">+90 (212) 555 12 34</p>
                    <p className="text-sm text-amber-200/80">WhatsApp: +90 (535) 123 45 67</p>
                  </div>
                </div>
                
                <div className="flex items-start group">
                  <div className="p-3 bg-gradient-to-br from-amber-600 to-amber-700 rounded-2xl mr-4 group-hover:scale-110 transition-transform shadow-md">
                    <Mail className="h-6 w-6 text-amber-50" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-amber-200 mb-1">E-posta</h3>
                    <p className="text-amber-100">info@leathercraft.com.tr</p>
                    <p className="text-sm text-amber-200/80">siparis@leathercraft.com.tr</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-amber-700 to-amber-800 p-6 rounded-2xl border border-amber-600/30 shadow-md">
                <div className="flex items-center mb-4">
                  <Clock className="h-6 w-6 text-amber-300 mr-3" />
                  <h3 className="font-serif font-semibold text-amber-50">Atölye Saatleri</h3>
                </div>
                <ul className="space-y-3 text-amber-100">
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Pazartesi - Cuma</span>
                    <span className="text-amber-300">09:00 - 18:00</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Cumartesi</span>
                    <span className="text-amber-300">10:00 - 16:00</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-medium">Pazar</span>
                    <span className="text-amber-400">Kapalı</span>
                  </li>
                </ul>
                <div className="mt-4 pt-4 border-t border-amber-600/30">
                  <p className="text-sm text-amber-200">
                    * Atölye ziyareti için lütfen önceden randevu alınız
                  </p>
                </div>
              </div>
              
              {/* Special Note */}
              <div className="mt-8 p-6 bg-amber-700/20 rounded-2xl border border-amber-600/30 backdrop-blur-sm">
                <h4 className="font-serif font-semibold text-amber-200 mb-2">Özel Uyarı</h4>
                <p className="text-sm text-amber-100 leading-relaxed">
                  Özel sipariş ürünlerin üretim süresi 7-14 iş günü arasındadır. 
                  Detaylı bilgi için lütfen bizimle iletişime geçin.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}