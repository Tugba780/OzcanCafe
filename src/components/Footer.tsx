import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-ozcan-green text-white border-t border-white/10">
      <div className="max-w-[1024px] mx-auto px-4 lg:px-[60px] py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <a href="/" className="text-2xl font-bold tracking-tight uppercase">
              ÖZCAN CAFE
            </a>
            <p className="text-white/60 text-sm leading-relaxed">
              En iyi kahve çekirdeklerini sizin için seçiyor, taze kavuruyor ve sevgiyle hazırlıyoruz.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-8 h-8 rounded-sm bg-white flex items-center justify-center hover:opacity-80 transition-all text-ozcan-green">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-sm bg-white flex items-center justify-center hover:opacity-80 transition-all text-ozcan-green">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-8 h-8 rounded-sm bg-white flex items-center justify-center hover:opacity-80 transition-all text-ozcan-green">
                <Twitter size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider">Hızlı Erişim</h4>
            <ul className="space-y-3">
              {['Anasayfa', 'Menü', 'Hakkımızda', 'Kariyer', 'İletişim'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 text-xs hover:text-white transition-colors duration-300">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/60 text-xs">
                <MapPin size={16} className="text-ozcan-light-green flex-shrink-0" />
                <span>İstanbul, No:42, Beşiktaş</span>
              </li>
              <li className="flex items-center gap-3 text-white/60 text-xs">
                <Phone size={16} className="text-ozcan-light-green" />
                <span>+90 212 123 45 67</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-wider">E-Bülten</h4>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="E-posta adresiniz"
                className="w-full bg-white/10 border border-white/20 rounded-md py-2 px-4 focus:outline-none focus:border-ozcan-light-green transition-colors text-white text-xs"
              />
              <button
                type="submit"
                className="bg-ozcan-light-green text-ozcan-green px-4 py-2 rounded-md text-xs font-bold transition-all duration-300"
              >
                Katıl
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-white/50 text-[11px]">
          <p>© {currentYear} Özcan Cafe. Tüm Hakları Saklıdır.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white transition-colors">Çerez Tercihleri</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
