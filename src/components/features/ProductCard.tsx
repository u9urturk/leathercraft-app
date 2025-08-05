import { useState } from 'react';
import { Star, Heart, Scissors } from 'lucide-react';
import { Product } from '../../types';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [liked, setLiked] = useState<boolean>(false);
  
  return (
    <div className="cognac-leather rounded-3xl shadow-large overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 group border border-leather-light/20">
      <div className="relative overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-leather-dark/60 to-transparent"></div>
        <button 
          onClick={() => setLiked(!liked)}
          className="absolute top-4 right-4 bg-cream/90 backdrop-blur-sm p-3 rounded-2xl shadow-medium hover:bg-cream transition-all duration-300 hover:scale-110"
        >
          <Heart 
            className={liked ? "text-red-500 fill-current" : "text-secondary-600"} 
            size={20} 
          />
        </button>
        <div className="absolute bottom-4 left-4">
          <span className="bg-accent-400/90 backdrop-blur-sm text-cream px-3 py-1 rounded-full text-sm font-medium">
            El Yapımı
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-serif font-semibold text-cream leather-embossed">{product.name}</h3>
          <span className="text-xl font-bold text-accent-200 bg-leather-dark/30 px-3 py-1 rounded-xl">{product.price}₺</span>
        </div>
        
        <p className="text-leather-light mb-6 leading-relaxed font-elegant">{product.description}</p>
        
        <div className="mb-6">
          <div className="flex items-center mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="text-accent-300 fill-current" size={16} />
            ))}
            <span className="text-sm text-leather-light ml-3 font-medium">(24 değerlendirme)</span>
          </div>
        </div>
        
        <div className="space-y-3 mb-6">
          {product.features.map((feature, index) => (
            <div key={index} className="flex items-center text-sm text-leather-light">
              <Scissors className="h-4 w-4 text-accent-300 mr-3 flex-shrink-0" />
              <span className="font-medium">{feature}</span>
            </div>
          ))}
        </div>
        
        <button className="w-full leather-button text-cream py-3 rounded-2xl font-semibold text-lg group-hover:scale-[0.98] transition-transform duration-200">
          <span className="flex items-center justify-center">
            Detaylı İncele
            <Scissors className="ml-2 group-hover:rotate-12 transition-transform" size={18} />
          </span>
        </button>
      </div>
    </div>
  );
}