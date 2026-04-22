/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedItems from './components/FeaturedItems';
import AboutSection from './components/AboutSection';
import CareerSection from './components/CareerSection';
import Footer from './components/Footer';
import AuthPage from './pages/AuthPage';
import AdminDashboard from './pages/AdminDashboard';
import { AuthProvider } from './components/AuthProvider';
import { ProtectedRoute } from './components/ProtectedRoute';
import { motion, useScroll, useSpring } from 'motion/react';

function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedItems />
      <AboutSection />
      <CareerSection />
      
      {/* Call to action section */}
      <section className="bg-ozcan-light-green py-20 px-4 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-ozcan-green mb-6">
            Hala Bir Filtre Kahve Denemediniz mi?
          </h2>
          <p className="text-ozcan-green/70 text-lg mb-10">
            Mağazamıza gelin veya hemen sipariş verin, Özcan Cafe farkını hissedin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-ozcan-green text-white px-10 py-3 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg text-center">
              Hemen Sipariş Ver
            </button>
            <button className="bg-white text-ozcan-green border-2 border-ozcan-green px-10 py-3 rounded-full font-semibold text-sm hover:bg-ozcan-green hover:text-white transition-all duration-300 text-center">
              Şubelerimizi Gör
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen flex flex-col selection:bg-ozcan-light-green selection:text-ozcan-green">
          {/* Progress Bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-ozcan-light-green origin-left z-[60]"
            style={{ scaleX }}
          />
          
          <Routes>
            <Route path="/admin" element={<ProtectedRoute adminOnly />} >
              <Route index element={<AdminDashboard />} />
            </Route>
            
            <Route path="*" element={
              <>
                <Header />
                <main className="flex-grow">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/auth" element={<AuthPage />} />
                  </Routes>
                </main>
                <Footer />
              </>
            } />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}
