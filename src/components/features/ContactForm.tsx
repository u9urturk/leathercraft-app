import { useState, ChangeEvent, FormEvent } from 'react';
import { Send, Scissors } from 'lucide-react';
import { ContactFormData } from '../../types';

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);
  
  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Form gönderme simülasyonu
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // Başarı mesajını 5 saniye sonra gizle
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };
  
  return (
    <div className="bg-gradient-to-br from-amber-800 to-amber-900 p-8 rounded-3xl shadow-xl border border-amber-700/30">
      <div className="flex items-center mb-8">
        <Scissors className="w-8 h-8 text-amber-300 mr-3" />
        <h2 className="text-3xl font-serif font-semibold text-amber-50">Atölye İletişim Formu</h2>
      </div>
      
      {submitSuccess && (
        <div className="mb-8 p-6 bg-amber-700/20 border border-amber-600/30 text-amber-200 rounded-2xl">
          <div className="flex items-center">
            <Scissors className="w-5 h-5 mr-2" />
            <span className="font-semibold">Mesajınız başarıyla gönderildi!</span>
          </div>
          <p className="mt-2 text-sm text-amber-100">Zanaatkarlarımız en kısa sürede size dönüş yapacak.</p>
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="name" className="block text-amber-200 mb-3 font-serif font-medium">Adınız Soyadınız</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-amber-600/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all bg-amber-50 text-amber-900 placeholder-amber-400"
              placeholder="Örn: Ahmet Yılmaz"
              required
            />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-amber-200 mb-3 font-serif font-medium">E-posta Adresiniz</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-amber-600/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all bg-amber-50 text-amber-900 placeholder-amber-400"
              placeholder="ornek@email.com"
              required
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label htmlFor="phone" className="block text-amber-200 mb-3 font-serif font-medium">Telefon Numaranız</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-amber-600/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all bg-amber-50 text-amber-900 placeholder-amber-400"
              placeholder="+90 (555) 123 45 67"
            />
          </div>
          
          <div>
            <label htmlFor="subject" className="block text-amber-200 mb-3 font-serif font-medium">Talep Konusu</label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-3 border-2 border-amber-600/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all bg-amber-50 text-amber-900 placeholder-amber-400"
              placeholder="Özel Cüzdan Siparişi"
              required
            />
          </div>
        </div>
        
        <div className="mb-8">
          <label htmlFor="message" className="block text-amber-200 mb-3 font-serif font-medium">Detaylı Mesajınız</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={6}
            className="w-full px-4 py-3 border-2 border-amber-600/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all bg-amber-50 text-amber-900 placeholder-amber-400 resize-none"
            placeholder="Lütfen ihtiyacınızı, renk tercihlerinizi ve özel isteklerinizi detaylı olarak açıklayın..."
            required
          ></textarea>
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-amber-50 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center group shadow-md hover:shadow-lg hover:scale-[1.02]"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-6 w-6 text-amber-50" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Atölyeye Gönderiliyor...
            </>
          ) : (
            <>
              <span>Atölye'ye Mesaj Gönder</span>
              <Send className="ml-3 group-hover:translate-x-1 transition-transform" size={20} />
            </>
          )}
        </button>
        
        <div className="mt-6 p-4 bg-amber-700/20 rounded-xl border border-amber-600/30 backdrop-blur-sm">
          <p className="text-sm text-amber-100 text-center">
            <Scissors className="w-4 h-4 inline mr-2" />
            Özel sipariş talepleri için detaylı açıklama yapmanız üretim sürecini hızlandıracaktır.
          </p>
        </div>
      </form>
    </div>
  );
}