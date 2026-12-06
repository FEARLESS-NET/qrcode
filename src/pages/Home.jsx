
import React from "react";
import { useNavigate } from "react-router-dom";

const goldText =
  "text-transparent bg-clip-text bg-gradient-to-r from-[#FFF3B0] via-[#FFD700] to-[#B8860B]";

const goldButton =
  "bg-gradient-to-r from-[#FFF0A6] via-[#FFD700] to-[#B8860B] text-black";

const Home = () => {
  const navigate = useNavigate();

  const stats = [
    { value: "12+", label: "Yillik tajriba", icon: "✦" },
    { value: "50K+", label: "Mamnun mijozlar", icon: "♛" },
    { value: "100+", label: "Milliy taomlar", icon: "❖" },
  ];

  const features = [
    {
      icon: "🥩",
      number: "01",
      title: "Tabiiy mahsulotlar",
      text: "Har kuni saralangan yangi go‘sht, sabzavot va sifatli ziravorlar.",
    },
    {
      icon: "🥘",
      number: "02",
      title: "Milliy retseptlar",
      text: "Avlodlardan meros bo‘lib kelayotgan an’anaviy ta'm va retseptlar.",
    },
    {
      icon: "♨️",
      number: "03",
      title: "Samimiy muhit",
      text: "Oilangiz va yaqinlaringiz bilan maroqli vaqt o‘tkazish uchun qulay maskan.",
    },
  ];

  const gallery = [
    {
      src: "https://images.unsplash.com/photo-1671048116810-6f885b2b35a5?auto=format&fit=crop&w=900&q=85",
      title: "Milliy osh",
      subtitle: "An'anaviy ta'm",
      size: "md:col-span-2 md:row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1768697358705-c1b60333da35?auto=format&fit=crop&w=700&q=85",
      title: "Restoran muhiti",
      subtitle: "Qulaylik va shinamlik",
      size: "",
    },
    {
      src: "https://images.unsplash.com/photo-1776993298422-3e8c397d0235?auto=format&fit=crop&w=700&q=85",
      title: "Dasturxon",
      subtitle: "Siz uchun tayyorlangan",
      size: "",
    },
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080704] text-white">

      {/* BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#FFD700]/10 blur-[150px]" />
        <div className="absolute top-[45%] -right-40 w-[500px] h-[500px] rounded-full bg-[#B8860B]/10 blur-[150px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,215,0,.6) 1px,transparent 1px),linear-gradient(90deg,rgba(255,215,0,.6) 1px,transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* HERO */}
      <section className="relative z-10 min-h-[850px] lg:min-h-screen flex items-center px-4 sm:px-8 lg:px-16 py-24">
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-[1.05fr_.95fr] gap-12 lg:gap-8 items-center">

          {/* LEFT */}
          <div className="relative z-10 text-center lg:text-left">

            <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-[#FFD700]/30 bg-[#FFD700]/[0.07] backdrop-blur-xl mb-8">
              <span className="w-2 h-2 rounded-full bg-[#FFD700] shadow-[0_0_15px_#FFD700] animate-pulse" />
              <span className="text-[#FFE27A] text-[10px] sm:text-xs font-bold tracking-[0.35em] uppercase">
                Milliy oshxona · 2026
              </span>
            </div>

            <p className="text-white/60 text-sm sm:text-base tracking-[0.3em] uppercase mb-4">
              Ta'm va an'analar uyg'unligi
            </p>

            <h1 className="font-black leading-[0.9] tracking-tight">
              <span className="block text-4xl sm:text-6xl lg:text-7xl">
                Xush
              </span>
              <span className="block text-4xl sm:text-6xl lg:text-7xl mt-2">
                kelibsiz
              </span>
              <span className={`block ${goldText} text-5xl sm:text-7xl lg:text-[100px] mt-5`}>
                OLIMJON
              </span>
              <span className={`block ${goldText} text-5xl sm:text-7xl lg:text-[100px]`}>
                G'
              </span>
            </h1>

            <div className="flex items-center justify-center lg:justify-start gap-4 my-7">
              <span className="w-12 h-px bg-[#FFD700]" />
              <span className="text-[#FFD700] text-xs tracking-[0.5em] uppercase">
                Dasturxoniga
              </span>
              <span className="w-12 h-px bg-[#FFD700]" />
            </div>

            <p className="max-w-lg mx-auto lg:mx-0 text-white/65 text-base sm:text-lg leading-8">
              Milliy taomlarning unutilmas ta'mi, samimiy xizmat va
              oilangiz uchun yaratilgan shinam muhit.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mt-9 justify-center lg:justify-start">
              <button
                onClick={() => navigate("/menu")}
                className={`group relative overflow-hidden px-9 py-5 rounded-xl ${goldButton} font-black text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(255,215,0,.25)] active:scale-95`}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Menyuni ko'rish
                  <span className="text-lg transition-transform group-hover:translate-x-2">→</span>
                </span>
              </button>

              <button
                onClick={() => navigate("/reservation")}
                className="px-9 py-5 rounded-xl border border-[#FFD700]/50 bg-white/[0.03] backdrop-blur-xl text-[#FFD700] font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 hover:bg-[#FFD700] hover:text-black hover:-translate-y-1 active:scale-95"
              >
                Stol bron qilish
              </button>
            </div>

            {/* MINI INFO */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 mt-12 text-white/45 text-xs">
              <span className="flex items-center gap-2">
                <span className="text-[#FFD700]">✦</span> Milliy ta'm
              </span>
              <span className="flex items-center gap-2">
                <span className="text-[#FFD700]">✦</span> Sifatli xizmat
              </span>
              <span className="flex items-center gap-2">
                <span className="text-[#FFD700]">✦</span> Oilaviy muhit
              </span>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative max-w-[540px] mx-auto w-full mt-8 lg:mt-0">

            <div className="absolute inset-8 rounded-full bg-[#FFD700]/20 blur-[100px]" />

            <div className="absolute -top-5 -right-2 sm:right-0 w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-[#FFD700]/30 animate-[spin_25s_linear_infinite]" />

            <div className="relative p-3 sm:p-4 rounded-[35px] border border-[#FFD700]/30 bg-gradient-to-br from-[#FFD700]/10 to-transparent backdrop-blur-xl">
              <div className="relative overflow-hidden rounded-[27px]">
                <img
                  src="https://images.unsplash.com/photo-1671048116810-6f885b2b35a5?auto=format&fit=crop&w=1200&q=85"
                  alt="OLIMJON G' milliy taomi"
                  className="w-full h-[420px] sm:h-[550px] lg:h-[650px] object-cover transition-transform duration-1000 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                <div className="absolute top-5 left-5 px-4 py-2 rounded-full bg-black/60 border border-[#FFD700]/30 backdrop-blur-xl">
                  <span className="text-[#FFD700] text-[10px] tracking-[0.25em] uppercase font-bold">
                    ✦ Signature taste
                  </span>
                </div>

                <div className="absolute bottom-6 left-5 right-5 sm:left-8 sm:right-8">
                  <p className="text-[#FFD700] text-xs tracking-[0.35em] uppercase font-bold">
                    Bizning tavsiyamiz
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-black mt-2">
                    To'y oshi
                  </h2>
                  <p className="text-white/65 text-sm mt-2">
                    An'anaviy usulda tayyorlangan haqiqiy milliy ta'm.
                  </p>
                </div>
              </div>
            </div>

            {/* FLOATING CARD */}
            <div className="absolute -bottom-7 -left-2 sm:-left-10 p-4 sm:p-5 rounded-2xl border border-[#FFD700]/30 bg-[#151105]/95 shadow-[0_15px_50px_rgba(0,0,0,.5)] backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#FFD700]/10 flex items-center justify-center text-2xl">
                  ♛
                </div>
                <div>
                  <p className="text-[#FFD700] font-black text-lg">12+</p>
                  <p className="text-white/50 text-[10px] uppercase tracking-widest">
                    Yillik tajriba
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -top-5 -left-3 text-[#FFD700]/50 text-5xl">
              ✧
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative z-10 px-4 sm:px-8 lg:px-16 py-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl border border-[#FFD700]/20 bg-gradient-to-br from-[#1B1608] to-[#0D0B06] p-7 text-center transition-all duration-500 hover:border-[#FFD700]/70 hover:-translate-y-2"
            >
              <span className="absolute -right-3 -top-5 text-7xl text-[#FFD700]/[0.06]">
                {item.icon}
              </span>
              <p className={`text-4xl sm:text-5xl font-black ${goldText}`}>
                {item.value}
              </p>
              <p className="mt-3 text-white/45 text-[10px] sm:text-xs tracking-[0.3em] uppercase font-bold">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="relative z-10 py-24 sm:py-32 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-16">
            <p className="text-[#FFD700] text-xs tracking-[0.5em] uppercase font-bold">
              Bizning ustunligimiz
            </p>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mt-5">
              Nega aynan <span className={goldText}>biz?</span>
            </h2>
            <p className="max-w-xl mx-auto text-white/45 mt-5 leading-7">
              Har bir taomda sifat, har bir xizmatda e'tibor va har bir
              tashrifda unutilmas taassurot.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {features.map((item) => (
              <div
                key={item.number}
                className="group relative overflow-hidden rounded-3xl border border-[#FFD700]/20 bg-gradient-to-b from-[#1A1508] to-[#0C0A05] p-8 sm:p-10 transition-all duration-500 hover:-translate-y-3 hover:border-[#FFD700]/70 hover:shadow-[0_20px_60px_rgba(255,215,0,.08)]"
              >
                <div className="absolute -right-5 -top-8 text-[120px] font-black text-[#FFD700]/[0.035]">
                  {item.number}
                </div>

                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl border border-[#FFD700]/30 bg-[#FFD700]/10 flex items-center justify-center text-3xl transition-all duration-500 group-hover:bg-[#FFD700] group-hover:scale-110">
                    {item.icon}
                  </div>

                  <p className="text-[#FFD700]/50 text-xs tracking-[0.3em] mt-8">
                    {item.number} / OLIMJON G'
                  </p>

                  <h3 className="text-2xl font-black text-[#FFE27A] mt-3">
                    {item.title}
                  </h3>

                  <p className="text-white/50 text-sm leading-7 mt-4">
                    {item.text}
                  </p>

                  <div className="w-12 h-[2px] bg-[#FFD700]/40 mt-8 transition-all duration-500 group-hover:w-24 group-hover:bg-[#FFD700]" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="relative z-10 px-4 sm:px-8 lg:px-16 pb-24">
        <div className="max-w-7xl mx-auto">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
            <div>
              <p className="text-[#FFD700] text-xs tracking-[0.5em] uppercase font-bold">
                Bizning muhit
              </p>
              <h2 className="text-4xl sm:text-5xl font-black mt-4">
                Bizning <span className={goldText}>galereya</span>
              </h2>
            </div>
            <p className="text-white/40 text-sm max-w-xs leading-6">
              Mazali taomlar va samimiy muhit — OLIMJON G' da.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4">
            {gallery.map((item, index) => (
              <div
                key={index}
                className={`group relative min-h-[260px] md:min-h-0 ${
                  item.size || "md:col-span-1"
                } rounded-3xl overflow-hidden border border-[#FFD700]/20`}
              >
                <img
                  loading="lazy"
                  src={item.src}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                  <p className="text-[#FFD700] text-[10px] uppercase tracking-[0.3em] font-bold">
                    {item.subtitle}
                  </p>
                  <h3 className="text-2xl font-black mt-2">
                    {item.title}
                  </h3>
                </div>

                <div className="absolute inset-3 rounded-2xl border border-white/0 transition-all duration-500 group-hover:border-[#FFD700]/50" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative z-10 px-4 sm:px-8 lg:px-16 pb-24">
        <div className="relative max-w-7xl mx-auto overflow-hidden rounded-[35px] border border-[#FFD700]/30 bg-gradient-to-br from-[#211A08] via-[#120F07] to-black p-10 sm:p-16 text-center">

          <div className="absolute -top-32 -left-20 w-80 h-80 bg-[#FFD700]/10 rounded-full blur-[100px]" />
          <div className="absolute -bottom-32 -right-20 w-80 h-80 bg-[#B8860B]/10 rounded-full blur-[100px]" />

          <div className="relative z-10">
            <span className="text-[#FFD700] text-3xl">✦</span>

            <p className="text-[#FFD700] text-xs tracking-[0.5em] uppercase font-bold mt-5">
              Sizni kutamiz
            </p>

            <h2 className="text-4xl sm:text-6xl font-black mt-5 leading-tight">
              Mazali lahzalar
              <br />
              <span className={goldText}>shu yerdan boshlanadi</span>
            </h2>

            <p className="max-w-xl mx-auto text-white/45 mt-6 leading-7">
              Yaqinlaringizni jamlang va OLIMJON G' bilan unutilmas
              dasturxon atrofida uchrashing.
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-9">
              <button
                onClick={() => navigate("/menu")}
                className={`px-9 py-4 rounded-xl ${goldButton} font-black text-xs uppercase tracking-[0.2em] transition-all hover:-translate-y-1 hover:shadow-[0_10px_35px_rgba(255,215,0,.25)]`}
              >
                Taomlarni ko'rish →
              </button>

              <button
                onClick={() => navigate("/reservation")}
                className="px-9 py-4 rounded-xl border border-[#FFD700]/50 text-[#FFD700] font-bold text-xs uppercase tracking-[0.2em] transition-all hover:bg-[#FFD700] hover:text-black"
              >
                Stol band qilish
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER DECORATION */}
      <div className="relative z-10 border-t border-[#FFD700]/10 py-7 text-center">
        <p className="text-white/25 text-[10px] tracking-[0.4em] uppercase">
          © OLIMJON G' · Milliy ta'm va an'analar
        </p>
      </div>
    </main>
  );
};

export default Home;
