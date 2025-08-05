import { Link } from 'react-router-dom';
import { Facebook, Instagram, Mail, Phone, MapPin, Scissors } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-amber-900 to-amber-950 border-t border-amber-700/30 pt-12 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-700 to-amber-800 rounded-xl flex items-center justify-center shadow-lg">
                <Scissors className="text-amber-50 w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-xl text-amber-50">HasimDeri</span>
                <span className="font-handwriting text-sm text-amber-200 -mt-1">el yapımı sanat</span>
              </div>
            </div>
            <p className="text-amber-200 mb-6 leading-relaxed">El yapımı deri cüzdanlar ve aksesuarlar. Geleneksel zanaatkarlık ile modern tasarımın buluştuğu nokta.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-amber-200 hover:text-amber-50 transition-all duration-300 p-2 rounded-lg hover:bg-amber-800/30">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-amber-200 hover:text-amber-50 transition-all duration-300 p-2 rounded-lg hover:bg-amber-800/30">
                <Instagram size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 text-amber-50 font-serif">Atölye Rehberi</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-amber-200 hover:text-amber-50 transition-all duration-300 flex items-center group">
                <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 group-hover:bg-amber-400 transition-colors"></span>
                Ana Sayfa
              </Link></li>
              <li><Link to="/products" className="text-amber-200 hover:text-amber-50 transition-all duration-300 flex items-center group">
                <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 group-hover:bg-amber-400 transition-colors"></span>
                Koleksiyon
              </Link></li>
              <li><Link to="/contact" className="text-amber-200 hover:text-amber-50 transition-all duration-300 flex items-center group">
                <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 group-hover:bg-amber-400 transition-colors"></span>
                Atölye
              </Link></li>
              <li><a href="#" className="text-amber-200 hover:text-amber-50 transition-all duration-300 flex items-center group">
                <span className="w-2 h-2 bg-amber-500 rounded-full mr-3 group-hover:bg-amber-400 transition-colors"></span>
                Zanaatkar Hikayesi
              </a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 text-amber-50 font-serif">Atölye İletişim</h3>
            <ul className="space-y-4 text-amber-200">
              <li className="flex items-start group">
                <MapPin className="mr-3 mt-1 flex-shrink-0 text-amber-500 group-hover:text-amber-400 transition-colors" size={18} />
                <span className="group-hover:text-amber-50 transition-colors">Zanaatkarlar Mahallesi, El Sanatları Sokak No:12, İstanbul</span>
              </li>
              <li className="flex items-center group">
                <Phone className="mr-3 flex-shrink-0 text-amber-500 group-hover:text-amber-400 transition-colors" size={18} />
                <span className="group-hover:text-amber-50 transition-colors">+90 (212) 555 12 34</span>
              </li>
              <li className="flex items-center group">
                <Mail className="mr-3 flex-shrink-0 text-amber-500 group-hover:text-amber-400 transition-colors" size={18} />
                <span className="group-hover:text-amber-50 transition-colors">info@hasimderi.com.tr</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6 text-amber-50 font-serif">Zanaatkar Bülteni</h3>
            <p className="text-amber-200 mb-6 leading-relaxed">Yeni koleksiyonlar, özel teklifler ve atölye haberlerini kaçırmayın.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="E-posta adresiniz" 
                className="px-4 py-3 w-full rounded-l-lg focus:outline-none text-amber-900 bg-amber-50 border border-amber-300 focus:border-amber-500 transition-colors"
              />
              <button className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 px-4 py-3 rounded-r-lg text-amber-50 transition-all duration-300">
                <Mail size={18} />
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-amber-800/30 pt-8 text-center">
          <p className="text-amber-300">&copy; {new Date().getFullYear()} LeatherCraft Atölyesi. El emeği ile üretilmiştir.</p>
        </div>
      </div>
    </footer>
  );
}