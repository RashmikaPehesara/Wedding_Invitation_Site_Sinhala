"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { clientData } from "@/config/clientData";
import { getContent, getFontFamily } from "@/utils/language";

const CountdownUnit = ({ value, label }) => {
  if (!clientData.toggles.showCountdown) return null;
  return (
    <div className="flex flex-col items-center justify-center 
w-[84px] h-[90px]
sm:w-[92px] sm:h-[112px]
md:w-[108px] md:h-[128px]
px-3 py-4 md:px-4 md:py-5
bg-white/95 backdrop-blur-sm rounded-2xl 
border border-[#C8A24C]/25 shrink-0

transition-all duration-300 ease-out cursor-default

shadow-[0_0_22px_rgba(200,162,76,0.22),0_0_55px_rgba(200,162,76,0.14),0_10px_24px_rgba(0,0,0,0.06)]

md:hover:-translate-y-1 
md:hover:scale-[1.03]

md:hover:border-[#C8A24C]/45

md:hover:shadow-[0_0_35px_rgba(200,162,76,0.38),0_0_85px_rgba(200,162,76,0.24),0_16px_36px_rgba(0,0,0,0.10)]

group">
      <motion.span 
        key={value}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-[1.9rem] sm:text-[2.3rem] md:text-5xl text-[var(--primary)] mb-0 drop-shadow-[0_0_10px_rgba(200,162,76,0.22)]"
        style={{ fontFamily: getFontFamily('accent') }}
      >
        {value.toString().padStart(2, "0")}
      </motion.span>
      <span 
        className="text-[12px] sm:text-xs md:text-sm uppercase tracking-widest text-[var(--text)] opacity-70"
        style={{ fontFamily: getFontFamily('body') }}
      >
        {label}
      </span>
    </div>
  );
};

export default function Story() {
  if (!clientData.toggles.showLoveStory) return null;

  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  });

  const storyTitle = getContent('story.title');
  const storyDescription = getContent('story.description');

  useEffect(() => {
    const targetDate = new Date(clientData.weddingDate).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const countdownLabels = getContent('hero.countdownLabels') || {
    days: "Days",
    hours: "Hours",
    mins: "Mins",
    secs: "Secs"
  };

  return (
    <section className="pt-6 md:pt-12 pb-10 px-4 bg-[var(--background)] relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 
            className="text-4xl md:text-5xl text-[var(--primary)] mb-8"
            style={{ fontFamily: getFontFamily('heading') }}
          >
            {storyTitle}
          </h2>
          <p 
            className="text-lg md:text-xl text-[var(--text)] leading-relaxed opacity-80 max-w-2xl mx-auto mb-16"
            style={{ fontFamily: getFontFamily('body') }}
          >
            {storyDescription}
          </p>
        </motion.div>

        {clientData.toggles.showCountdown && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-nowrap justify-center gap-3 sm:gap-4 md:gap-6 pb-10 md:pb-0"
          >
            <CountdownUnit value={timeLeft.days} label={countdownLabels.days} />
            <CountdownUnit value={timeLeft.hours} label={countdownLabels.hours} />
            <CountdownUnit value={timeLeft.minutes} label={countdownLabels.mins} />
            <CountdownUnit value={timeLeft.seconds} label={countdownLabels.secs} />
          </motion.div>
        )}
      </div>
    </section>
  );
}
