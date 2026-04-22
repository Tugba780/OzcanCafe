import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useEffect } from 'react';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1920&h=800',
    title: 'Özcan Cafe Deneyimi',
    subtitle: 'Her Yudumda Kalite ve Tutku',
    cta: 'Menüyü Keşfet',
  },
  {
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1920&h=800',
    title: 'Sıcak Bir Karşılama',
    subtitle: 'En Taze Kahve Çekirdeklerinden Sizin İçin Seçildi',
    cta: 'Hakkımızda',
  },
  {
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=1920&h=800',
    title: 'Taze ve Lezzetli',
    subtitle: 'El Yapımı Pastalarımızla Gününüzü Tatlandırın',
    cta: 'Sipariş Ver',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(current === slides.length - 1 ? 0 : current + 1);
  const prevSlide = () => setCurrent(current === 0 ? slides.length - 1 : current - 1);

  return (
    <section className="relative h-[480px] md:h-[480px] overflow-hidden bg-ozcan-light-green">
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: index === current ? 1 : 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 max-w-[1024px] mx-auto px-4 lg:px-[60px] flex flex-col md:flex-row items-center justify-between"
        >
          <div className="flex-1 text-left py-12 md:py-0">
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={index === current ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-4xl md:text-5xl font-extrabold text-ozcan-green mb-6 leading-tight"
            >
              {slide.title}
            </motion.h1>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={index === current ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="text-lg md:text-xl text-ozcan-green/80 mb-8 max-w-md"
            >
              {slide.subtitle}
            </motion.p>
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={index === current ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-ozcan-green text-white px-8 py-3 rounded-full font-semibold text-sm transition-colors duration-300"
            >
              Hemen Keşfet
            </motion.button>
          </div>
          
          <motion.div 
            className="flex-1 hidden md:flex justify-end"
            initial={{ x: 50, opacity: 0 }}
            animate={index === current ? { x: 0, opacity: 1 } : { x: 50, opacity: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="w-[420px] h-[320px] bg-white rounded-xl shadow-2xl overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </motion.div>
      ))}

      {/* Navigation Arrows - Using minimal style */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full border border-ozcan-green/20 text-ozcan-green hover:bg-ozcan-green hover:text-white transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full border border-ozcan-green/20 text-ozcan-green hover:bg-ozcan-green hover:text-white transition-colors"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === current ? 'bg-ozcan-green w-4' : 'bg-ozcan-green/30'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
