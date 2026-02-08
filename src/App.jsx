import { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Ghost, PartyPopper, Mail, ArrowRight, Volume2, VolumeX, Sparkles, Gem } from 'lucide-react';
import './index.css';

const stages = [
  { id: 0, title: "A tiny secret...", type: "intro" },
  { id: 1, title: "Every moment with you is special", type: "reasons" },
  { id: 2, title: "Will you be mine forever? 💍", type: "proposal" },
];

const reasons = [
  "Your smile lights up my whole world ✨",
  "The way you make everything better just by being there ❤️",
  "Our late night talks and inside jokes 😂",
  "How you always know exactly what I'm thinking 🧠",
  "Because you're my favorite person in the entire universe 🌌"
];

const noButtonTexts = [
  "No 💔",
  "Are you sure? 🥺",
  "Wait, reconsider! 🛑",
  "Click 'Yes' instead! ✨",
  "Error: Heart not found 🚫",
  "You're teasing me! 😜",
  "Try harder! 🔥",
  "I'm drifting away... 💨",
  "Catch me if you can! 🏃",
  "Give up and say Yes! 💘",
];

const HeartBackground = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const generateHearts = () => {
      const newHearts = Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        size: Math.random() * 30 + 10,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: Math.random() * 10 + 10,
      }));
      setHearts(newHearts);
    };
    generateHearts();
  }, []);

  return (
    <div className="heart-bg">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="heart"
          initial={{ y: '110vh', opacity: 0 }}
          animate={{
            y: '-10vh',
            opacity: [0, 0.4, 0],
            rotate: 360
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear"
          }}
          style={{
            fontSize: `${heart.size}px`,
            left: `${heart.left}%`,
            position: 'absolute'
          }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};

function App() {
  const [currentStage, setCurrentStage] = useState(0);
  const [isAccepted, setIsAccepted] = useState(false);

  const [noTextIndex, setNoTextIndex] = useState(0);
  const [currentReasonIndex, setCurrentReasonIndex] = useState(0);
  const [isAudioOn, setIsAudioOn] = useState(false);


  const handleNoClick = () => {
    setNoTextIndex((prev) => (prev + 1) % noButtonTexts.length);
  };

  const handleNextStage = () => {
    if (currentStage < stages.length - 1) {
      setCurrentStage(currentStage + 1);
    }
  };

  const handleYes = () => {
    setIsAccepted(true);
    const duration = 10 * 1000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        particleCount,
        spread: 70,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ff4d6d', '#ff8fa3', '#ffffff']
      });
      confetti({
        particleCount,
        spread: 70,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ff4d6d', '#ff8fa3', '#ffffff']
      });
    }, 250);
  };

  const renderStage = () => {
    switch (currentStage) {
      case 0:
        return (
          <motion.div
            className="stage-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="icon-container">
              <Mail size={80} className="primary-icon" color="#ff4d6d" />
            </div>
            <h1>{stages[0].title}</h1>
            <p className="stage-text">I've been wanting to tell you something... 💌</p>
            <button className="btn btn-yes" onClick={handleNextStage}>
              Open Envelope <ArrowRight size={20} />
            </button>
          </motion.div>
        );
      case 1:
        return (
          <motion.div
            className="stage-content"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
          >
            <h1>{stages[1].title}</h1>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReasonIndex}
                className="memory-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <p className="stage-text">"{reasons[currentReasonIndex]}"</p>
              </motion.div>
            </AnimatePresence>
            <div className="button-group">
              {currentReasonIndex < reasons.length - 1 ? (
                <button className="btn btn-yes" onClick={() => setCurrentReasonIndex(prev => prev + 1)}>
                  Next Reason 🌸
                </button>
              ) : (
                <button className="btn btn-yes" onClick={handleNextStage}>
                  One more thing... 💍
                </button>
              )}
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            className="stage-content"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Sparkles size={60} color="#ff4d6d" />
            <h1>{stages[2].title}</h1>
            <div className="button-group">
              <button
                className="btn btn-yes"
                onClick={handleYes}
                style={{ fontSize: '1.4rem', padding: '1.2rem 3rem' }}
              >
                YES! 💕
              </button>

              {!isAccepted && (
                <button

                  className="btn btn-no"
                  onClick={handleNoClick}
                >

                  {noButtonTexts[noTextIndex]}
                </button>
              )}

            </div>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <main>
      <HeartBackground />

      {/* Audio Toggle (Placeholder functionality as audio assets aren't provided) */}
      <div style={{ position: 'fixed', top: '20px', right: '20px', zIndex: 100 }}>
        <button onClick={() => setIsAudioOn(!isAudioOn)} className="btn" style={{ padding: '0.8rem', borderRadius: '50%' }}>
          {isAudioOn ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </button>
      </div>

      <div className="container">
        <AnimatePresence mode="wait">
          {!isAccepted ? (
            <motion.div key="stages">
              <div className="progress-dots">
                {stages.map((s, idx) => (
                  <div key={s.id} className={`dot ${idx === currentStage ? 'active' : ''}`} />
                ))}
              </div>
              {renderStage()}
            </motion.div>
          ) : (
            <motion.div
              className="success-container"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", damping: 10, stiffness: 100 }}
            >
              <PartyPopper size={80} color="#ff4d6d" />
              <h1> Aapka selection ho gaya hai</h1>
              <img
                src="https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExMTN6MmN2dTA1N3R3bDM4OG9uM2Z1bWsza2MzYXh4eW5sYXh5ejB2OSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/bMKZQXqLTaQSUgy82l/giphy.gif"
                alt="Celebration"
                className="valentine-gif"
              />
              <p className="stage-text">I love you 😘</p>
              <p className="stage-text">Khilade ek plate momo fir?</p>
              <div style={{ marginTop: '1rem', display: 'flex', gap: '10px' }}>
                <Gem color="#ff4d6d" size={40} />
                <Heart color="#ff4d6d" fill="#ff4d6d" size={40} />
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

export default App;
