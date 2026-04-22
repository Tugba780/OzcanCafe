import { motion } from 'motion/react';

const items = [
  {
    name: 'İmza Latte',
    description: 'Özel harmanlanmış espresso ve kadifemsi sütün mükemmel uyumu.',
    image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=400&h=400',
    tag: 'Popüler',
  },
  {
    name: 'Belçika Çikolatalı Pasta',
    description: 'Kat kat bitter çikolata ve taze krema ile hazırlanan efsanevi lezzet.',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400&h=400',
    tag: 'Yeni',
  },
  {
    name: 'Cold Brew',
    description: '12 saat boyunca soğuk demlenen, ferahlatıcı ve düşük asiditeli kahve.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400&h=400',
    tag: 'Seçim',
  },
  {
    name: 'Fıstıklı Croissant',
    description: 'Tereyağlı dış katman ve Antep fıstıklı dolgunun muhteşem birleşimi.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400&h=400',
    tag: 'Şefin Özel',
  },
];

export default function FeaturedItems() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1024px] mx-auto px-4 lg:px-[60px]">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-ozcan-green/60 font-bold uppercase tracking-widest text-xs"
          >
            Sizin İçin Seçtiklerimiz
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-extrabold text-ozcan-green mt-2"
          >
            Öne Çıkan Lezzetler
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px]">
          {items.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-ozcan-beige rounded-xl overflow-hidden transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 right-3 bg-ozcan-green text-white text-[10px] font-bold px-2 py-1 rounded">
                  {item.tag}
                </div>
              </div>
              <div className="p-5 text-center flex-grow flex flex-col items-center justify-center">
                <div className="w-10 h-10 bg-ozcan-green text-white rounded-full flex items-center justify-center mb-3 text-lg">
                  {index % 2 === 0 ? '☕' : '🍰'}
                </div>
                <h3 className="text-base font-bold text-ozcan-green mb-2">{item.name}</h3>
                <p className="text-ozcan-green/70 text-xs leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
