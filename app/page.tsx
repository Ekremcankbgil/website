import Image from "next/image";
import { categories, products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-10">
      {/* Hero Section */}
      <section className="relative h-[500px] w-full bg-gray-900 text-white">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1920&auto=format&fit=crop"
            alt="Construction Site"
            fill
            className="object-cover opacity-50"
            priority
          />
        </div>
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-start">
          <h1 className="text-5xl font-bold mb-4">
            Projeleriniz İçin <br />
            <span className="text-erka-orange">En Kaliteli Malzemeler</span>
          </h1>
          <p className="text-xl mb-8 max-w-2xl">
            İnşaat, tadilat ve dekorasyon projelerinizde ihtiyacınız olan her şey
            ERKA güvencesiyle kapınızda.
          </p>
          <button className="bg-erka-orange hover:bg-orange-700 text-white font-bold py-3 px-8 rounded-lg transition-colors flex items-center gap-2">
            Alışverişe Başla <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 border-l-4 border-erka-orange pl-4">
          Kategoriler
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group relative h-64 rounded-xl overflow-hidden cursor-pointer shadow-md hover:shadow-xl transition-shadow"
            >
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <h3 className="text-white text-2xl font-bold text-center px-2">
                  {cat.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold border-l-4 border-erka-orange pl-4">
            Öne Çıkan Ürünler
          </h2>
          <a href="#" className="text-erka-orange font-semibold hover:underline flex items-center gap-1">
            Tümünü Gör <ArrowRight size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features / Benefits */}
      <section className="bg-gray-100 py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-erka-orange/10 rounded-full flex items-center justify-center mx-auto mb-4 text-erka-orange">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Güvenli Ödeme</h3>
              <p className="text-gray-600">3D Secure ile güvenli alışveriş imkanı.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-erka-orange/10 rounded-full flex items-center justify-center mx-auto mb-4 text-erka-orange">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 17h4V5H2v12h3"/><path d="M20 17h2v-3.34a4 4 0 0 0-1.17-2.83L19 9h-5"/><path d="M14 17h1"/><circle cx="7.5" cy="17.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Hızlı Teslimat</h3>
              <p className="text-gray-600">Stoktan aynı gün kargo avantajı.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow-sm">
              <div className="w-16 h-16 bg-erka-orange/10 rounded-full flex items-center justify-center mx-auto mb-4 text-erka-orange">
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/></svg>
              </div>
              <h3 className="text-xl font-bold mb-2">7/24 Destek</h3>
              <p className="text-gray-600">Uzman ekibimizle her zaman yanınızdayız.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
