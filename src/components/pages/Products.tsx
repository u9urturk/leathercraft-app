import { products } from '../../data/products';
import ProductCard from '../features/ProductCard';
import { Scissors, Filter } from 'lucide-react';

export default function Products() {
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
            Koleksiyonumuz
          </h1>
          <p className="text-xl md:text-2xl text-amber-800 max-w-3xl mx-auto leading-relaxed">
            Geleneksel zanaatkarlık teknikleriyle üretilmiş, özenle seçilmiş deri ürünlerimizi keşfedin. Her parça, ustalarımızın deneyimi ve tutkusuyla hayat buluyor.
          </p>
        </div>
        
        {/* Filter Section */}
        <div className="flex justify-center mb-12">
          <div className="bg-gradient-to-b from-amber-800 to-amber-900 rounded-2xl p-6 shadow-lg">
            <div className="flex flex-wrap items-center justify-center space-x-4">
              <Filter className="w-5 h-5 text-amber-50" />
              <span className="text-amber-50 font-serif font-semibold">Filtrele:</span>
              <div className="flex flex-wrap justify-center space-x-3 space-y-3">
                <button className="bg-gradient-to-r from-amber-600 to-amber-700 text-amber-50 px-4 py-2 rounded-xl text-sm font-medium shadow-md hover:shadow-lg transition-all duration-300 w-full min-w-[120px]">
                  Tümü
                </button>
                <button className="border border-amber-600 text-amber-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-amber-700/30 transition-all duration-300 w-full min-w-[120px]">
                  Cüzdanlar
                </button>
                <button className="border border-amber-600 text-amber-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-amber-700/30 transition-all duration-300 w-full min-w-[120px]">
                  Çantalar
                </button>
                <button className="border border-amber-600 text-amber-200 px-4 py-2 rounded-xl text-sm font-medium hover:bg-amber-700/30 transition-all duration-300 w-full min-w-[120px]">
                  Aksesuarlar
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="animate-float"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
        
        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="max-w-2xl mx-auto bg-gradient-to-br from-amber-800 to-amber-900 rounded-3xl p-10 shadow-xl">
            <Scissors className="w-10 h-10 text-amber-300 mx-auto mb-4" />
            <h3 className="text-2xl font-serif font-bold text-amber-50 mb-4">
              Özel Tasarım İsteği
            </h3>
            <p className="text-amber-200 mb-6">
              Aradığınız ürünü bulamadınız mı? Size özel tasarım yapalım.
            </p>
            <button className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-amber-50 px-8 py-3 rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
              Özel Sipariş Ver
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}