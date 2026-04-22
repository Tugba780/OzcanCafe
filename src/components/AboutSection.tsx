import { motion } from 'motion/react';

export default function AboutSection() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-[1024px] mx-auto px-4 lg:px-[60px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-ozcan-green/60 font-bold uppercase tracking-widest text-xs">Bizim Hikayemiz</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-ozcan-green mt-2 mb-6">
              Özcan Cafe Deneyimi: Her Yudumda Kalite
            </h2>
            <p className="text-ozcan-green/80 text-lg leading-relaxed mb-6">
              2010 yılında küçük bir dükkanda başlayan yolculuğumuz, bugün kahve tutkunlarının buluşma noktası haline geldi. Bizim için kahve, sadece bir içecek değil; bir sanat ve paylaşmanın en samimi halidir.
            </p>
            <p className="text-ozcan-green/80 text-lg leading-relaxed mb-8">
              Dünyanın en iyi çiftliklerinden özenle seçtiğimiz kahve çekirdeklerini, usta ellerde taze taze kavuruyor ve sizin için hazırlıyoruz.
            </p>
            <button className="bg-ozcan-green text-white px-8 py-3 rounded-full font-semibold text-sm transition-all duration-300">
              Hikayemizi Keşfedin
            </button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-xl border-4 border-ozcan-light-green">
              <img 
                src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800&h=1000" 
                alt="Cafe Interior" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
