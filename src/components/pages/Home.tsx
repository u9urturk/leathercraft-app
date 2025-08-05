import { Link } from 'react-router-dom';
import { ArrowRight, Award, Heart, Scissors, Sparkles } from 'lucide-react';

export default function Home() {
    return (
        <div className="relative">
            {/* Hero Section with Parallax */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                {/* Parallax Background */}
                <div className="absolute inset-0 z-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-fixed"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1606107557195-0e29a4b5f4b2?auto=format&fit=crop&w=2000&q=80')`,
                            transform: 'translateZ(-1px) scale(1.5)',
                        }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-amber-900/90 to-amber-950/95"></div>

                    {/* Floating Elements */}
                    <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-700/30 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-amber-600/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center py-20 md:py-32">
                    <div className="max-w-4xl mx-auto">
                        <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 text-amber-50 leading-tight">
                            El Yapımı Deri
                            <span className="block text-amber-200 font-handwriting text-4xl md:text-6xl mt-2">Zanaatkarlığı</span>
                        </h1>
                        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-amber-100 leading-relaxed">
                            Geleneksel zanaatkarlık teknikleriyle modern tasarımın buluştuğu özel koleksiyon. Her ürün, ustalarımızın deneyimi ve tutkusuyla hayat buluyor.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Link
                                to="/products"
                                className="bg-amber-700 hover:bg-amber-600 text-amber-50 px-10 py-4 rounded-full font-semibold text-lg flex items-center justify-center group transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                            >
                                Koleksiyonu Keşfet
                                <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" size={20} />
                            </Link>
                            <Link
                                to="/contact"
                                className="border-2 border-amber-500 px-10 py-4 rounded-full font-semibold text-lg hover:bg-amber-500/20 hover:border-amber-400 transition-all duration-300 text-amber-200 backdrop-blur-sm"
                            >
                                Atölye Ziyareti
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                    <div className="w-8 h-12 rounded-full border-2 border-amber-400 flex justify-center p-1">
                        <div className="w-2 h-2 bg-amber-400 rounded-full animate-scroll"></div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-gradient-to-b from-amber-50 to-amber-100 relative">
                {/* Parallax Background */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-10"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=2000&q=80')`,
                            transform: 'translateZ(-1px) scale(1.2)',
                        }}
                    ></div>
                </div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-serif font-bold text-amber-900 mb-4">Neden HasimDeri?</h2>
                        <p className="text-xl text-amber-800 max-w-2xl mx-auto">El emeği ile üretilen her ürününde kalite, estetik ve dayanıklılık bir arada</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 border border-amber-200">
                            <div className="w-20 h-20 bg-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Award className="h-10 w-10 text-amber-50" />
                            </div>
                            <h3 className="text-2xl font-serif font-semibold mb-4 text-amber-900">Premium Malzeme</h3>
                            <p className="text-amber-700 leading-relaxed">İtalyan ve Türk derilerinin en kalitelileri. Doğal yaşlanma ile güzelleşen dokusu.</p>
                        </div>

                        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 border border-amber-200">
                            <div className="w-20 h-20 bg-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Sparkles className="h-10 w-10 text-amber-50" />
                            </div>
                            <h3 className="text-2xl font-serif font-semibold mb-4 text-amber-900">Kişisel Tasarım</h3>
                            <p className="text-amber-700 leading-relaxed">Size özel, benzersiz tasarımlar. Kendi tarzınızı yansıtan özel detaylar.</p>
                        </div>

                        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2 border border-amber-200">
                            <div className="w-20 h-20 bg-amber-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                                <Heart className="h-10 w-10 text-amber-50" />
                            </div>
                            <h3 className="text-2xl font-serif font-semibold mb-4 text-amber-900">Usta İşçiliği</h3>
                            <p className="text-amber-700 leading-relaxed">Nesillerdir süren zanaatkarlık geleneği. Her dikiş, her detay özenle işlenmiş.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section with Parallax */}
            <section className="relative py-20 md:py-32 overflow-hidden">
                {/* Parallax Background */}
                <div className="absolute inset-0 z-0">
                    <div
                        className="absolute inset-0 bg-cover bg-center bg-fixed"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1551698618-1dfe5d97d256?auto=format&fit=crop&w=2000&q=80')`,
                            transform: 'translateZ(-1px) scale(1.5)',
                        }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-900/80 to-amber-950/90"></div>

                    {/* Floating Elements */}
                    <div className="absolute top-20 left-20 w-40 h-40 bg-amber-600/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-20 right-20 w-60 h-60 bg-amber-700/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                </div>

                <div className="container mx-auto px-6 text-center relative z-10 py-20">
                    <div className="max-w-4xl mx-auto">
                        <Scissors className="w-16 h-16 text-amber-300 mx-auto mb-6 animate-pulse" />
                        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-amber-50">Özel Tasarım Atölyesi</h2>
                        <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-amber-100 leading-relaxed">
                            Hayalinizdeki deri ürünü birlikte tasarlayalım. Kişisel zevkinizi ve ihtiyaçlarınızı yansıtan özel parçalar üretiyoruz.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Link
                                to="/contact"
                                className="bg-amber-700 hover:bg-amber-600 text-amber-50 px-10 py-4 rounded-full font-semibold text-lg flex items-center justify-center group transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
                            >
                                Atölye Randevusu Al
                                <Scissors className="ml-3 group-hover:rotate-12 transition-transform" size={20} />
                            </Link>
                            <Link
                                to="/products"
                                className="border-2 border-amber-500 px-10 py-4 rounded-full font-semibold text-lg hover:bg-amber-500/20 hover:border-amber-400 transition-all duration-300 text-amber-200 backdrop-blur-sm"
                            >
                                Örnek Çalışmalar
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

         
        </div>
    );
}