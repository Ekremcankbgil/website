import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-erka-orange text-white p-2 rounded font-bold text-2xl tracking-tighter">
                ERKA
              </div>
            </div>
            <p className="mb-6 text-gray-400">
              İnşaat sektöründe 20 yılı aşkın tecrübemizle, en kaliteli malzemeleri en uygun fiyatlarla sunuyoruz.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-erka-orange hover:text-white transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-erka-orange hover:text-white transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-erka-orange hover:text-white transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-erka-orange hover:text-white transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Hızlı Erişim</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">Anasayfa</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">Hakkımızda</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">Ürünler</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">Projeler</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">İletişim</Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">Kategoriler</h3>
            <ul className="space-y-3">
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">Çimento & Harç</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">Yalıtım Malzemeleri</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">Boya & Astar</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">Hırdavat & El Aletleri</Link>
              </li>
              <li>
                <Link href="#" className="hover:text-erka-orange transition-colors">Kaba İnşaat</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white text-lg font-bold mb-6">İletişim</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="text-erka-orange flex-shrink-0" size={20} />
                <span>
                  Organize Sanayi Bölgesi<br />
                  12. Cadde No: 45<br />
                  İstanbul, Türkiye
                </span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone className="text-erka-orange flex-shrink-0" size={20} />
                <span>+90 (212) 555 01 23</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail className="text-erka-orange flex-shrink-0" size={20} />
                <span>info@erkainsaat.com.tr</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} ERKA İnşaat Malzemeleri A.Ş. Tüm hakları saklıdır.
          </div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">Gizlilik Politikası</Link>
            <Link href="#" className="hover:text-white">Kullanım Şartları</Link>
            <Link href="#" className="hover:text-white">KVKK</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
