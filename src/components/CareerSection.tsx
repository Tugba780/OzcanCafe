import { motion } from 'motion/react';

export default function CareerSection() {
  return (
    <section className="py-24 bg-ozcan-green text-white relative overflow-hidden">
      <div className="max-w-[1024px] mx-auto px-4 lg:px-[60px] relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex-1 order-2 md:order-1"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img 
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&q=80&w=400&h=500" 
                  alt="Team member 1" 
                  className="rounded-xl w-full aspect-[3/4] object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1442975811066-f44e66e5691b?auto=format&fit=crop&q=80&w=400&h=300" 
                  alt="Cafe atmosphere" 
                  className="rounded-xl w-full aspect-square object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=400&h=400" 
                  alt="Team member 2" 
                  className="rounded-xl w-full aspect-square object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
                <img 
                  src="https://images.unsplash.com/photo-1525648199074-cee30ba79a4a?auto=format&fit=crop&q=80&w=400&h=500" 
                  alt="Barista at work" 
                  className="rounded-xl w-full aspect-[3/4] object-cover shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 order-1 md:order-2"
          >
            <span className="text-ozcan-light-green font-bold uppercase tracking-widest text-xs">Katılın Bize</span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mt-2 mb-6">
              Özcan Cafe Ekibine Katılın
            </h2>
            <p className="text-white/70 text-lg leading-relaxed mb-6">
              Kahve tutkusunu profesyonel bir kariyerle birleştirmek ister misiniz? Özcan Cafe'de biz bir aile gibiyiz ve her geçen gün büyüyoruz.
            </p>
            <ul className="space-y-4 mb-8">
              {['Sürekli Eğitim ve Gelişim', 'Esnek Çalışma Saatleri', 'Pozitif ve İlham Verici Ortam', 'Kariyer Fırsatları'].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-ozcan-light-green/20 flex items-center justify-center text-ozcan-light-green">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <span className="font-medium text-white/90">{item}</span>
                </li>
              ))}
            </ul>
            <button className="bg-white text-ozcan-green hover:bg-ozcan-light-green hover:text-ozcan-green px-10 py-3 rounded-full font-semibold text-sm transition-all duration-300">
              İş Fırsatlarını Gör
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
