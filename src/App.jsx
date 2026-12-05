/**
 * Asosiy marshrutlar (Routing).
 * Navbar va Footer global, sahifalar lazy yuklanadi.
 */
import React, { lazy, Suspense, useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { NavbarDefault } from './components/Navbar';
import { SimpleFooter } from './components/Footer';

const Home = lazy(() => import('./pages/Home'));
const Menu = lazy(() => import('./pages/Menu'));
const Order = lazy(() => import('./pages/Order'));
const Reservation = lazy(() => import('./pages/Reservation'));
const Admin = lazy(() => import('./pages/Admin'));
const Login = lazy(() => import('./pages/Login'));

// Loader uchun barcha animatsiyalar shu yerda (Tailwind konfiguratsiyasiga bog'liq emas)
const LoaderStyles = () => (
  <style>{`
    @keyframes loaderRiseIn {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes loaderShimmer {
      0%   { background-position: 200% center; }
      100% { background-position: -200% center; }
    }
    @keyframes loaderFadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes loaderBreathe {
      0%, 100% { opacity: 0.35; transform: scale(0.9); }
      50%      { opacity: 1;    transform: scale(1.1); }
    }
    @keyframes loaderGlow {
      0%, 100% { opacity: 0.25; }
      50%      { opacity: 0.45; }
    }
    @keyframes loaderLineGrow {
      from { transform: scaleX(0); }
      to   { transform: scaleX(1); }
    }
    @keyframes loaderFloatUp {
      0%   { transform: translateY(0) translateX(0) scale(1); opacity: 0; }
      10%  { opacity: 0.8; }
      90%  { opacity: 0.8; }
      100% { transform: translateY(-110vh) translateX(var(--drift, 0px)) scale(0.4); opacity: 0; }
    }

    .loader-root {
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: geometricPrecision;
    }
    .loader-letter {
      display: inline-block;
      background: linear-gradient(90deg, #8C6A1E 0%, #E8D9A8 25%, #C9A227 45%, #FFF6D1 55%, #C9A227 70%, #8C6A1E 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      animation:
        loaderRiseIn 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both,
        loaderShimmer 3.5s linear infinite;
    }

    .loader-ember {
      position: fixed;
      bottom: -12px;
      width: var(--size, 3px);
      height: var(--size, 3px);
      border-radius: 50%;
      background: radial-gradient(circle, #F3E2A6, #C9A227 60%, transparent 70%);
      box-shadow: 0 0 8px rgba(201, 162, 39, 0.5);
      pointer-events: none;
      animation: loaderFloatUp linear infinite;
    }
  `}</style>
);

const LoadingFallback = () => {
  const letters = "OLIMJON G'".split("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Progress bar 3 sekundda to'ladi (App dagi splash vaqti bilan bir xil)
    const timer = setTimeout(() => setLoaded(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="loader-root fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#0a0705]"
      style={{ animation: 'loaderFadeIn 0.6s ease-out both' }}
    >
      <LoaderStyles />

      {/* Fon: chuqur qo'ng'ir gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#17110b] via-[#0a0705] to-[#0d0906]" />

      {/* Yumshoq markaziy nur */}
      <div
        className="absolute top-1/2 left-1/2 w-[620px] h-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A227] blur-[200px]"
        style={{ animation: 'loaderGlow 4s ease-in-out infinite' }}
      />

      {/* Yon tomondagi iliq dog'lar */}
      <div className="absolute -top-[25%] -left-[15%] w-[640px] h-[640px] rounded-full bg-[#8A4B14] opacity-20 blur-[220px]" />
      <div className="absolute -bottom-[25%] -right-[15%] w-[640px] h-[640px] rounded-full bg-[#6B4A12] opacity-25 blur-[220px]" />

      {/* Uchqunlar */}
      {[...Array(18)].map((_, i) => (
        <span
          key={i}
          className="loader-ember"
          style={{
            left: `${(i * 5.6 + 3) % 100}%`,
            '--size': `${2 + (i % 3)}px`,
            '--drift': `${((i % 4) - 1.5) * 40}px`,
            animationDuration: `${6 + (i % 5) * 1.3}s`,
            animationDelay: `${i * 0.45}s`,
          }}
        />
      ))}

      {/* Asosiy kontent */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">

        {/* Brend nomi */}
        <h1 className="flex flex-wrap justify-center gap-x-1 font-display font-bold tracking-[0.04em] text-5xl md:text-7xl lg:text-8xl">
          {letters.map((letter, index) => (
            <span
              key={index}
              className="loader-letter"
              style={{ animationDelay: `${index * 0.12}s, ${index * 0.12}s` }}
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </h1>

        {/* Pastki chiziq va yozuv */}
        <div
          className="mt-7 flex items-center gap-4"
          style={{ animation: 'loaderFadeIn 1s ease-out 0.9s both' }}
        >
          <div
            className="h-px w-24 origin-right bg-gradient-to-r from-transparent to-[#C9A227]"
            style={{ animation: 'loaderLineGrow 1s ease-out 0.9s both' }}
          />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.55em] text-[#D9BC6A]">
            Premium
          </span>
          <div
            className="h-px w-24 origin-left bg-gradient-to-l from-transparent to-[#C9A227]"
            style={{ animation: 'loaderLineGrow 1s ease-out 0.9s both' }}
          />
        </div>

        {/* Nuqtali indikator */}
        <div className="mt-10 flex items-center gap-3">
          {[...Array(4)].map((_, i) => (
            <span
              key={i}
              className="h-2 w-2 rounded-full bg-[#C9A227]"
              style={{
                animation: `loaderBreathe 1.6s ease-in-out ${i * 0.2}s infinite`,
                boxShadow: '0 0 10px rgba(201,162,39,0.6)',
              }}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="mt-9 w-64 sm:w-72">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#2a2016]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#7A5C14] via-[#C9A227] to-[#F3E2A6]"
              style={{
                width: loaded ? '100%' : '0%',
                transition: 'width 3s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Pastki bezak */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-3">
          <div className="h-px w-14 bg-gradient-to-r from-transparent to-[#C9A227]/70" />
          <div className="h-1.5 w-1.5 rounded-full bg-[#C9A227]" />
          <div className="h-px w-14 bg-gradient-to-l from-transparent to-[#C9A227]/70" />
        </div>
      </div>
    </div>
  );
};

const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-black text-white">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-yellow-400">404</h1>
      <p className="text-xl mt-4">Sahifa topilmadi</p>
      <a href="/" className="mt-6 inline-block px-6 py-3 bg-yellow-400 text-black rounded-xl font-bold">
        Bosh sahifaga qaytish
      </a>
    </div>
  </div>
);

function App() {
  const [splash, setSplash] = useState(true);

  useEffect(() => {
    // Sayt birinchi marta ochilganda loaderni 3 sekund ko'rsatish
    const timer = setTimeout(() => setSplash(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  if (splash) {
    return <LoadingFallback />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <NavbarDefault />
      <main className="flex-grow pt-20">
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/order" element={<Order />} />
            <Route path="/reservation" element={<Reservation />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <SimpleFooter />
    </div>
  );
}

export default App;