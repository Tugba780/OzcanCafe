import { useState, FormEvent, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, User, ArrowRight, Loader2, Check, X, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState<string | null>(null);
  
  // Validation states
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [nameError, setNameError] = useState<string | null>(null);

  const navigate = useNavigate();

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const checkPasswordStrength = (pass: string) => {
    const requirements = [
      { regex: /.{8,}/, label: 'En az 8 karakter' },
      { regex: /[A-Z]/, label: 'BÜYÜK harf' },
      { regex: /[a-z]/, label: 'küçük harf' },
      { regex: /[0-9]/, label: 'Rakam' },
      { regex: /[^A-Za-z0-9]/, label: 'Özel karakter' },
    ];
    
    return requirements.map(req => ({
      ...req,
      met: req.regex.test(pass)
    }));
  };

  const passwordRequirements = checkPasswordStrength(password);
  const isPasswordStrong = passwordRequirements.every(req => req.met);

  const handleAuth = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setEmailError(null);
    setPasswordError(null);
    setNameError(null);

    let hasError = false;

    // Basic required validation
    if (!email) {
      setEmailError('E-posta alanı boş bırakılamaz');
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError('Geçerli bir e-posta adresi giriniz');
      hasError = true;
    }

    if (!password) {
      setPasswordError('Şifre alanı boş bırakılamaz');
      hasError = true;
    } else if (!isLogin && !isPasswordStrong) {
      setPasswordError('Lütfen tüm şifre kriterlerini karşılayın');
      hasError = true;
    }

    if (!isLogin && !fullName) {
      setNameError('Ad Soyad alanı boş bırakılamaz');
      hasError = true;
    }

    if (hasError) return;

    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
        alert('Kayıt başarılı! Lütfen e-postanızı doğrulayın.');
      }
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Bir hata oluştu');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-white px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full"
      >
        <div className="bg-ozcan-beige p-8 rounded-2xl shadow-xl border-t-4 border-ozcan-green">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-extrabold text-ozcan-green uppercase mb-2">
              {isLogin ? 'Hoş Geldiniz' : 'Hesap Oluştur'}
            </h1>
            <p className="text-ozcan-green/60 text-sm">
              Özcan Cafe dünyasına giriş yapın
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-ozcan-green/70">Ad Soyad</label>
                <div className="relative">
                  <User className={`absolute left-3 top-1/2 -translate-y-1/2 ${nameError ? 'text-red-400' : 'text-ozcan-green/40'}`} size={18} />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className={`w-full bg-white border ${nameError ? 'border-red-300 focus:border-red-500' : 'border-ozcan-green/10 focus:border-ozcan-green'} rounded-lg py-3 pl-10 pr-4 focus:outline-none transition-colors text-ozcan-green`}
                    placeholder="Adınız Soyadınız"
                  />
                </div>
                <AnimatePresence>
                  {nameError && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-red-500 text-[10px] font-bold uppercase">{nameError}</motion.p>
                  )}
                </AnimatePresence>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-ozcan-green/70">E-Posta</label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 ${emailError ? 'text-red-400' : 'text-ozcan-green/40'}`} size={18} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`w-full bg-white border ${emailError ? 'border-red-300 focus:border-red-500' : 'border-ozcan-green/10 focus:border-ozcan-green'} rounded-lg py-3 pl-10 pr-4 focus:outline-none transition-colors text-ozcan-green`}
                  placeholder="email@ornek.com"
                />
              </div>
              <AnimatePresence>
                {emailError && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-red-500 text-[10px] font-bold uppercase">{emailError}</motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-ozcan-green/70">Şifre</label>
              <div className="relative">
                <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 ${passwordError ? 'text-red-400' : 'text-ozcan-green/40'}`} size={18} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`w-full bg-white border ${passwordError ? 'border-red-300 focus:border-red-500' : 'border-ozcan-green/10 focus:border-ozcan-green'} rounded-lg py-3 pl-10 pr-4 focus:outline-none transition-colors text-ozcan-green`}
                  placeholder="••••••••"
                />
              </div>
              <AnimatePresence>
                {passwordError && (
                  <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="text-red-500 text-[10px] font-bold uppercase">{passwordError}</motion.p>
                )}
              </AnimatePresence>

              {/* Password Strength Indicator for sign-up */}
              {!isLogin && password.length > 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 p-4 bg-white rounded-xl border border-ozcan-green/5 space-y-2 shadow-inner">
                  <div className="flex items-center gap-2 mb-3">
                    <ShieldAlert size={14} className={isPasswordStrong ? "text-green-500" : "text-amber-500"} />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-ozcan-green/60">Güvenlik Kontrolü</span>
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {passwordRequirements.map((req, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        {req.met ? (
                          <Check size={12} className="text-green-500" />
                        ) : (
                          <X size={12} className="text-red-300" />
                        )}
                        <span className={`text-[10px] font-medium ${req.met ? 'text-green-600' : 'text-gray-400'}`}>
                          {req.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full mt-3 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ 
                        width: `${(passwordRequirements.filter(r => r.met).length / passwordRequirements.length) * 100}%`,
                        backgroundColor: isPasswordStrong ? '#22c55e' : '#f59e0b'
                      }}
                      className="h-full"
                    />
                  </div>
                </motion.div>
              )}
            </div>

            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 border border-red-100 rounded-lg p-3"
              >
                <p className="text-red-600 text-[11px] font-bold text-center leading-tight uppercase tracking-tight">{error}</p>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-ozcan-green text-white py-4 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-ozcan-green-dark transition-all shadow-lg flex items-center justify-center gap-2 group disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  {isLogin ? 'Giriş Yap' : 'Kayıt Ol'}
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button
              onClick={() => {
                setIsLogin(!isLogin);
                setError(null);
                setEmailError(null);
                setPasswordError(null);
                setNameError(null);
              }}
              className="text-ozcan-green/60 text-xs font-bold uppercase hover:text-ozcan-green transition-colors"
            >
              {isLogin ? 'Henüz hesabınız yok mu? Kayıt olun' : 'Zaten hesabınız var mı? Giriş yapın'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
