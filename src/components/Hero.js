"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { clientData } from "@/config/clientData";
import { getContent, getFontFamily } from "@/utils/language";

export default function Hero() {
  const content = clientData.languageSettings.sinhalaEnabled 
    ? clientData.contentSI 
    : clientData.contentEN;

  const groomName = getContent('hero.groomName');
  const brideName = getContent('hero.brideName');
  const welcomeText = getContent('hero.welcomeText');
  const heroImages = (content.hero && content.hero.heroImages) || clientData.contentEN.hero.heroImages;

  const dateLabels = getContent('hero.dateLabels') || {};

  const dateObj = new Date(clientData.weddingDate);
  const dayEn = dateObj.toLocaleDateString('en-US', { weekday: 'long' });
  const monthEn = dateObj.toLocaleDateString('en-US', { month: 'short' });
  
  const dayName = dateLabels[dayEn] || dayEn;
  const dateNum = dateObj.getDate();
  const monthShort = (dateLabels[monthEn] || monthEn).toUpperCase();
  const year = dateObj.getFullYear();
  const weddingTime = getContent('hero.weddingTime') || clientData.weddingTime;

  return (
    <section className="relative min-h-screen flex flex-col justify-end overflow-visible bg-[var(--background)]">
      {/* Background Images */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: 1.05 }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Mobile Image */}
          <div className="block md:hidden relative w-full h-full">
            <Image
              src={heroImages.mobile}
              alt="Couple Background Mobile"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
          {/* Desktop Image */}
          <div className="hidden md:block relative w-full h-full">
            <Image
              src={heroImages.desktop}
              alt="Couple Background Desktop"
              fill
              priority
              className="object-cover object-center"
            />
          </div>
        </motion.div>
        
        <div 
          className="absolute bottom-0 left-0 w-full h-[43vh] z-10"
          style={{
            background: "linear-gradient(to bottom, rgba(248, 247, 244, 0.0) 0%, rgba(248, 247, 244, 0.8) 40%, rgba(248, 247, 244, 1) 100%)"
          }}
        />
      </div>

      {/* Text Container */}
      <div className="relative z-20 flex flex-col items-center text-center w-full px-4 pb-0 md:pb-0 mt-auto md:translate-y-[200px]">
        {clientData.toggles.showWelcomeText && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          >
            <p 
              className={`text-xs md:text-sm uppercase mb-6 text-[var(--text-muted)] font-medium ${
                clientData.languageSettings.sinhalaEnabled ? 'tracking-wide' : 'tracking-[0.2em]'
              }`}
              style={{ fontFamily: getFontFamily('body'), lineHeight: clientData.languageSettings.sinhalaEnabled ? '1.1' : 'normal' }}
            >  
              {welcomeText}
            </p>
          </motion.div>
        )}

        <h1
          className="text-6xl md:text-8xl text-[#1E2D2B] mb-4 font-normal tracking-wide flex flex-col items-center"
          style={{ fontFamily: getFontFamily('names'), lineHeight: clientData.languageSettings.sinhalaEnabled ? '1.4' : '1.15' }}
        >
          {/* Groom Name */}
          <div className="flex overflow-hidden">
            {clientData.languageSettings.sinhalaEnabled ? (
              <motion.span
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {groomName}
              </motion.span>
            ) : (
              groomName.split("").map((char, index) => (
                <motion.span
                  key={`groom-${index}`}
                  initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: index * 0.06, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))
            )}
          </div>

          {/* Ampersand */}
          <motion.span
            initial={{ opacity: 0, scale: 0.6, filter: "blur(8px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            transition={{ delay: clientData.languageSettings.sinhalaEnabled ? 0.3 : groomName.length * 0.06 + 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="block text-5xl md:text-7xl text-[#D4B671] my-2 font-light opacity-90 drop-shadow-[0_0_10px_rgba(212,182,113,0.35)]"
            style={{ 
              fontFamily: getFontFamily('accent')
            }}
          >
            &amp;
          </motion.span>

          {/* Bride Name */}
          <div className="flex overflow-hidden">
            {clientData.languageSettings.sinhalaEnabled ? (
              <motion.span
                initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block"
              >
                {brideName}
              </motion.span>
            ) : (
              brideName.split("").map((char, index) => (
                <motion.span
                  key={`bride-${index}`}
                  initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ delay: (groomName.length + index) * 0.06 + 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))
            )}
          </div>
        </h1>

        {/* Date Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
          className="flex flex-row items-center justify-between w-full max-w-[320px] md:max-w-[420px] mt-0 mb-[-10px]"
        >
          <div className="flex-1 flex justify-end pr-4 md:pr-6 translate-y-4 md:translate-y-6">
            <span 
              className={`text-[15px] md:text-[18px] uppercase text-[#1E2D2B] opacity-60 font-bold ${
                clientData.languageSettings.sinhalaEnabled ? 'tracking-[0.05em]' : 'tracking-[0.3em]'
              }`}
              style={{ fontFamily: getFontFamily('body') }}
            >
              {dayName}
            </span>
          </div>

          <div className="flex flex-col items-center justify-center w-[80px] h-[105px] md:w-[110px] md:h-[130px] bg-white rounded-2xl border border-[#C8A24C]/30 px-2 py-2 relative z-20 shrink-0 translate-y-4 md:translate-y-6 transition-all duration-500 ease-out shadow-[0_0_25px_rgba(212,182,113,0.35),0_0_60px_rgba(212,182,113,0.18),0_12px_30px_rgba(0,0,0,0.08)] md:hover:shadow-[0_0_35px_rgba(212,182,113,0.45),0_0_80px_rgba(212,182,113,0.25)]">
            <span 
              className={`text-[13px] md:text-sm text-[#1E2D2B] opacity-70 mt-2.5 font-semibold ${
                clientData.languageSettings.sinhalaEnabled ? 'tracking-wide' : 'tracking-widest'
              }`}
              style={{ fontFamily: getFontFamily('body') }}
            >
              {monthShort}
            </span>
            <span 
              className="text-5xl md:text-6xl text-[#C8A24C] font-normal leading-none drop-shadow-[0_0_12px_rgba(200,162,76,0.3)]" 
              style={{ fontFamily: getFontFamily('accent') }}
            >
              {dateNum}
            </span>
            <span 
              className={`text-[15px] md:text-[18px] text-[#1E2D2B] opacity-70 mt-2.9 font-semibold ${
                clientData.languageSettings.sinhalaEnabled ? 'tracking-wide' : 'tracking-widest'
              }`}
              style={{ fontFamily: getFontFamily('body') }}
            >
              {year}
            </span>
          </div>

          <div className="flex-1 flex justify-start pl-4 md:pl-6 translate-y-4 md:translate-y-6">
            <span 
              className={`text-[16px] md:text-[18px] uppercase text-[#1E2D2B] opacity-60 font-bold whitespace-nowrap ${
                clientData.languageSettings.sinhalaEnabled ? 'tracking-[0.05em]' : 'tracking-[0.3em]'
              }`}
              style={{ fontFamily: getFontFamily('body') }}
            >
              {weddingTime}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
