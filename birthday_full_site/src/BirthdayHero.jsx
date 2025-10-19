import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./styles.css";

export default function BirthdayHero() {
  const [stage, setStage] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  const steps = [
    {
      id: "eyes",
      text: "Your eyes , the most beautiful thing I could ever get lost in.",
      coords: { left: "45%", top: "25%" },
      pointer: { x: 110, y: -40 },
    },
    {
      id: "smile",
      text: "That smile that brightens my whole world.",
      coords: { left: "58%", top: "42%" },
      pointer: { x: 90, y: 10 },
    },
    {
      id: "arms",
      text: "Your arms , the strongest hug and the safest place.",
      coords: { left: "63%", top: "62%" },
      pointer: { x: 70, y: 80 },
    },
    {
      id: "heart",
      text: "A heart of gold , kind, fierce, and mine.",
      coords: { left: "50%", top: "60%" },
      pointer: { x: 40, y: 70 },
    },
    {
      id: "final",
      text: "Every glance, every smile, every heartbeat of yours lights up my universe. Happy Birthday to the one who makes love feel like magic.",
      coords: { left: "50%", top: "10%" },
      pointer: { x: 0, y: -120 },
    },
  ];

  useEffect(() => {
    let t = null;
    if (playing) {
      t = setInterval(() => {
        setStage((s) => (s + 1) % steps.length);
      }, 3600);
    }
    return () => clearInterval(t);
  }, [playing]);

  useEffect(() => {
    if (audioRef.current) {
      if (playing) audioRef.current.play().catch(() => {});
      else audioRef.current.pause();
    }
  }, [playing]);

  return (
    <div className="page">
      <div className="card">
        <header className="header">
          <div className="title">
            <div className="icon">🎂</div>
            <div>
              <div className="main">Happy Birthday</div>
              <div className="sub">A special surprise for you</div>
            </div>
          </div>
          <div className="controls">
            <button onClick={() => setPlaying((p) => !p)} className="btn">
              {playing ? "Pause" : "Play & Start"}
            </button>
            <button onClick={() => { setStage(0); setPlaying(true); }} className="btn primary">Start Show</button>
          </div>
        </header>

        <div className="body">
          <div className="photo-area">
            <div className="glow1"></div>
            <div className="glow2"></div>
            <img src="/bf.jpg" alt="boyfriend" className="photo" />
            {steps.map((s, i) => (
              <AnimatePresence key={s.id}>
                {i === stage && (
                  <motion.div initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} style={{ left: s.coords.left, top: s.coords.top }} className="marker">
                    <div className="pointerWrap">
                      <motion.div animate={{ rotate: [0, -6, 6, 0] }} transition={{ repeat: Infinity, duration: 2.2 }} className="pointerSvg" style={{ left: s.pointer.x, top: s.pointer.y }}>
                        <svg width="160" height="120" viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M10 130 C60 60, 120 60, 170 10" stroke="rgba(255,255,255,0.9)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          <circle cx="170" cy="10" r="8" fill="white" />
                        </svg>
                      </motion.div>

                      <div className="bubble" style={{ left: s.pointer.x + 48, top: s.pointer.y - 36 }}>
                        <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.45 }} className="bubbleInner">
                          <div className="bubbleText">{s.text}</div>
                          <div className="bubbleCount">{i + 1} / {steps.length}</div>
                        </motion.div>
                      </div>

                      <motion.div animate={{ scale: [0.95, 1.06, 0.96] }} transition={{ repeat: Infinity, duration: 2.6 }} className="glowRing" style={{ left: s.pointer.x - 20, top: s.pointer.y - 18 }}>
                        <div className="ring"></div>
                      </motion.div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            ))}
            <div className="floating1">💖</div>
            <div className="floating2">✨</div>
          </div>

          <aside className="side">
            <h3>For my love</h3>
            <p className="desc">Every line will point to a reason why I adore you. Use Play to begin or step through manually.</p>

            <div className="stepsList">
              {steps.map((s, i) => (
                <button key={s.id} className={`step ${i===stage? 'active': ''}`} onClick={() => { setStage(i); setPlaying(false); }}>{s.id.charAt(0).toUpperCase()+s.id.slice(1)}<div className="small">{s.text}</div></button>
              ))}
            </div>

            <div className="messageCard">
              <div className="label">Final message</div>
              <div className="final">Every glance, every smile, every heartbeat of yours lights up my universe. Happy Birthday to the one who makes love feel like magic.</div>
            </div>

            <audio ref={audioRef} src="/bgm.mp3" loop />
            <div className="note">Tip: Replace bf.jpg and bgm.mp3 in the public folder to personalize. Autoplay may be blocked by browsers so press Play.</div>
          </aside>
        </div>

        <footer className="foot">Made with love ❤️ • Share this link with him</footer>
      </div>
    </div>
  );
}
