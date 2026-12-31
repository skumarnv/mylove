import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, Music2, VolumeX, X, Sparkles } from "lucide-react";
import memory1 from "./generalpic/pic-1.jpg";
import memory2 from "./generalpic/pic-2.jpg";
import memory3 from "./generalpic/pic-3.jpg";
import memory4 from "./generalpic/pic-4.jpg";
import memory5 from "./generalpic/pic-5.jpg";

const memories = [
  { src: memory1, title: "The little moments", note: "The simplest moments become special when I'm with you." },
  { src: memory5, title: "A favourite day", note: "One more memory I wish I could relive a thousand times." },
  { src: memory3, title: "Us, always", note: "My favourite place will always be beside you." },
  { src: memory4, title: "A beautiful beginning", note: "Here's to every chapter still waiting for us." }
];

function makeStars() {
  return Array.from({ length: 46 }, (_, i) => ({
    id: i, left: `${(i * 37.7) % 100}%`, top: `${(i * 61.3) % 100}%`,
    delay: `${(i % 9) * 0.37}s`, size: i % 5 === 0 ? 4 : 2
  }));
}

function MusicButton() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);
  const nodesRef = useRef(null);

  const toggle = async () => {
    if (playing) {
      nodesRef.current?.ctx.suspend();
      setPlaying(false);
      return;
    }
    try {
      if (!nodesRef.current) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        const master = ctx.createGain();
        master.gain.value = 0.12;
        master.connect(ctx.destination);
        const notes = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];
        const oscillators = notes.map((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq;
          gain.gain.value = 0.22;
          osc.connect(gain); gain.connect(master);
          osc.start();
          return { osc, gain, freq, i };
        });
        nodesRef.current = { ctx, oscillators };
        let step = 0;
        const playNote = () => {
          if (!nodesRef.current || ctx.state !== "running") return;
          const now = ctx.currentTime;
          oscillators.forEach(({ gain }, i) => {
            gain.gain.cancelScheduledValues(now);
            gain.gain.setValueAtTime(0.015, now);
            if (i === step % oscillators.length) {
              gain.gain.linearRampToValueAtTime(0.22, now + 0.12);
              gain.gain.exponentialRampToValueAtTime(0.015, now + 1.15);
            }
          });
          step++;
        };
        playNote();
        audioRef.current = window.setInterval(playNote, 850);
      }
      await nodesRef.current.ctx.resume();
      console.log("Audio Context:", nodesRef.current.ctx.state);
      setPlaying(true);
      setPlaying(true);
    } catch (error) {
      console.error("Could not start the ambient sound", error);
    }
  };

  useEffect(() => () => {
    if (audioRef.current) window.clearInterval(audioRef.current);
    nodesRef.current?.ctx.close();
  }, []);

  return <button className="music-button" onClick={toggle} aria-label={playing ? "Pause music" : "Play music"}>
    {playing ? <Music2 size={17}/> : <VolumeX size={17}/>}
    <span>{playing ? "Music on" : "Play our melody"}</span>
  </button>;
}

function HeartScene({ onOpen }) {
  const stars = makeStars();
  return <main className="hero">
    <div className="stars" aria-hidden="true">
      {stars.map(star => <i key={star.id} style={{ left: star.left, top: star.top, animationDelay: star.delay, width: star.size, height: star.size }} />)}
    </div>
    <div className="glow glow-one"/><div className="glow glow-two"/>
    <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>
      <Sparkles size={14}/> A LITTLE UNIVERSE MADE FOR YOU <Sparkles size={14}/>
    </motion.div>
    <motion.div className="heart-wrap" initial={{ opacity: 0, scale: .7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, type: "spring" }}>
      <motion.button className="heart-button" onClick={onOpen} aria-label="Open our memories" animate={{ scale: [1, 1.07, 1] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}>
        <Heart className="big-heart" fill="url(#heartGradient)" stroke="rgba(255,220,232,.9)" strokeWidth="1.1"/>
        <svg width="0" height="0"><defs><linearGradient id="heartGradient" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#ff9dbb"/><stop offset=".55" stopColor="#f34f83"/><stop offset="1" stopColor="#b51d5b"/></linearGradient></defs></svg>
        <span className="heart-label">OPEN<br/>MY HEART</span>
      </motion.button>
      <span className="orbit orbit-a"/><span className="orbit orbit-b"/>
      <span className="tiny-heart heart-a">♥</span><span className="tiny-heart heart-b">♥</span>
    </motion.div>
    <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .55 }}>
      <p className="script">My Love,</p>
      <h1>Our forever <em>starts here.</em></h1>
      {/* <p className="hero-quote">“Two hearts, one promise, and a lifetime of beautiful beginnings.”</p>
      <p className="sub-quote">Let's begin our new life — one filled with little adventures, endless laughter, and a love that keeps growing.</p> */}
    
      <div className="new-year-message">
        <p className="year-heading">
          Thank You, 2026. Welcome, 2027! ❤️
        </p>

        <p className="hero-quote">
          You made 2026 unforgettable.
        </p>

        <p className="sub-quote">
          Thank you for entering my life and filling it
          with beautiful memories, unexpected happiness,
          endless smiles and a love I never want to lose.
        </p>

        <p className="year-welcome">
          Welcome, 2027! ✨
        </p>

        <p className="sub-quote">
          A new year, a new beginning, and the start
          of our beautiful journey together.
        </p>

        <p className="sub-quote">
          I don't wish for happiness just this year.
          I wish for every year ahead to bring smiles
          to our faces, joy to our hearts, countless
          unforgettable moments, and strength to our
          togetherness.
        </p>

        <p className="forever-quote">
          One life. Two hearts. Endless memories.
          Forever us. ❤️
        </p>
      </div>

    </motion.div>
    <motion.button className="discover" onClick={onOpen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
      Step into our story <ArrowRight size={16}/>
    </motion.button>
    <div className="bottom-note">MADE WITH ALL MY LOVE <span>♡</span></div>
  </main>;
}

// function Memories({ onBack }) {
//   const [selected, setSelected] = useState(null);
//   return <motion.main className="memories-page" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
//     <header className="memory-header">
//       <button className="back-button" onClick={onBack}><ArrowLeft size={17}/> Back to our heart</button>
//       <span className="memory-kicker"><Heart size={13} fill="currentColor"/> OUR LITTLE COLLECTION</span>
//     </header>
//     <section className="memory-intro">
//       <p className="script">Every picture has a feeling...</p>
//       <h1>Our beautiful <em>memories.</em></h1>
//       <p>Little snapshots, endless feelings. Every moment with you deserves a place in my heart.</p>
//     </section>
//     <section className="photo-grid">
//       {memories.map((memory, index) => <motion.button className={`photo-card card-${index + 1}`} key={memory.src} onClick={() => setSelected(memory)} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .12 }} whileHover={{ y: -8, rotate: index % 2 ? 1 : -1 }}>
//         <div className="photo-frame">
//           <img src={memory.src} alt={memory.title} onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.classList.add("photo-placeholder"); }}/>
//           <div className="placeholder-content"><Heart size={28}/><span>Add your photo</span></div>
//         </div>
//         <span className="photo-title">{memory.title}</span>
//         <span className="photo-note">{memory.note}</span>
//       </motion.button>)}
//     </section>
//     <div className="memory-footer">“I choose you. In every lifetime, in every version of our story.” <span>♡</span></div>
//     <AnimatePresence>
//       {selected && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
//         <button className="close-lightbox" onClick={() => setSelected(null)} aria-label="Close"><X/></button>
//         <motion.div className="lightbox-card" initial={{ scale: .88, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={e => e.stopPropagation()}>
//           <img src={selected.src} alt={selected.title} onError={e => e.currentTarget.style.display = "none"}/>
//           <p className="script">{selected.title}</p><p>{selected.note}</p>
//         </motion.div>
//       </motion.div>}
//     </AnimatePresence>
//   </motion.main>;
// }

function Memories({ onBack }) {
  const [selected, setSelected] = useState(null);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [privateOpen, setPrivateOpen] = useState(false);

  const unlockPrivate = (e) => {
    e.preventDefault();

    if (password === "queen") {
      setPasswordOpen(false);
      setPassword("");
      setPasswordError("");
      setPrivateOpen(true);
    } else {
      setPasswordError("Oops! That's not the magic word. Try again ❤️");
    }
  };

  return (
    <motion.main
      className="memories-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <header className="memory-header">
        <button
          className="back-button"
          onClick={() => {
            if (privateOpen) {
              setPrivateOpen(false);
            } else {
              onBack();
            }
          }}
        >
          <ArrowLeft size={17} />
          {privateOpen ? "Back to our memories" : "Back to our heart"}
        </button>

        <span className="memory-kicker">
          <Heart size={13} fill="currentColor" />
          {privateOpen ? "JUST YOU & ME" : "OUR LITTLE COLLECTION"}
        </span>
      </header>

      {!privateOpen ? (
        <>
          <section className="memory-intro">
            <p className="script">Every picture has a feeling...</p>
            <h1>Our beautiful <em>memories.</em></h1>
            <p>
              Little snapshots, endless feelings.
              Every moment with you deserves a place in my heart.
            </p>
          </section>

          <section className="photo-grid">
            {memories.map((memory, index) => (
              <motion.button
                className={`photo-card card-${(index % 4) + 1}`}
                key={memory.src}
                onClick={() => setSelected(memory)}
                whileHover={{ y: -8 }}
              >
                <div className="photo-frame">
                  <img src={memory.src} alt={memory.title} />
                </div>
                <span className="photo-title">{memory.title}</span>
                <span className="photo-note">{memory.note}</span>
              </motion.button>
            ))}
          </section>

          <div className="memory-footer">
            “I choose you. In every lifetime,
            in every version of our story.”
            <span>♡</span>
          </div>

          <button
            className="secret-link"
            onClick={() => {
              setPasswordOpen(true);
              setPasswordError("");
            }}
          >
            <Heart size={15} fill="currentColor" />
            Only You & Me
            <span>♡</span>
          </button>
        </>
      ) : (
        <>
          <section className="memory-intro">
            <p className="script">A little secret, just for us...</p>
            <h1>Our private <em>moments.</em></h1>
            <p>
              Some memories are too special to share
              with the world. These belong only to us.
            </p>
          </section>

          <section className="photo-grid">
            {privateMemories.map((memory, index) => (
              <motion.button
                className={`photo-card card-${(index % 4) + 1}`}
                key={memory.filename}
                onClick={() => setSelected(memory)}
                whileHover={{ y: -8 }}
              >
                <div className="photo-frame">
                  <img src={memory.src} alt={memory.title} />
                </div>
                <span className="photo-title">{memory.title}</span>
                <span className="photo-note">{memory.note}</span>
              </motion.button>
            ))}
          </section>

          {privateMemories.length === 0 && (
            <p className="empty-private">
              Our secret memories are waiting to be added. ❤️
            </p>
          )}

          <div className="memory-footer">
            “Our little secrets, our sweetest memories,
            our forever.”
            <span>♡</span>
          </div>
        </>
      )}

      {/* Password popup */}
      <AnimatePresence>
        {passwordOpen && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPasswordOpen(false)}
          >
            <motion.form
              className="password-card"
              onSubmit={unlockPrivate}
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="close-lightbox"
                onClick={() => setPasswordOpen(false)}
              >
                <X />
              </button>

              <Heart
                size={42}
                fill="#f16c9b"
                color="#f16c9b"
              />

              <p className="script">Just between us...</p>

              <h2>Our Secret Place ❤️</h2>

              <p>
                Some things are meant for only you and me.
                Enter our secret word to unlock them.
              </p>

              <input
                type="password"
                placeholder="Enter our secret password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
                autoFocus
              />

              {passwordError && (
                <span className="password-error">
                  {passwordError}
                </span>
              )}

              <button className="unlock-button" type="submit">
                Unlock Our Memories ❤️
              </button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen photo viewer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <button
              className="close-lightbox"
              onClick={() => setSelected(null)}
            >
              <X />
            </button>

            <motion.div
              className="lightbox-card"
              initial={{ scale: 0.88, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selected.src} alt={selected.title} />
              <p className="script">{selected.title}</p>
              <p>{selected.note}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.main>
  );
}
const privateFiles = import.meta.glob(
  "./privatepic/*.{jpg,JPG,jpeg,png,webp}",
  {
    eager: true,
    query: "?url",
    import: "default"
  }
);

const privateQuotes = {
  "1kiss.jpg": {
    title: "Our First Kiss ❤️",
    note: "Our first kiss… a little moment that became one of my forever favourites. If I could pause time, I'd choose that moment again."
  },
  "1meet.jpg": {
    title: "Our First Meeting 🌸",
    note: "Kutralam gave me more than beautiful memories. It gave me the day I met someone who would become my whole world."
  },
  "2kiss.JPG": {
    title: "That Forehead Kiss 😘",
    note: "When the photographer asked me to kiss your forehead, I didn't need a second thought. Loving you gently is my favourite thing."
  },
  "3kiss.jpg": {
    title: "Again and Again 💕",
    note: "You asked me again and again… and how could I ever say no to you? Some moments are simply too precious to refuse."
  }
};

const privateMemories = Object.entries(privateFiles)
  .map(([path, src]) => {
    const filename = path.split("/").pop();

    return {
      src,
      filename,
      ...(privateQuotes[filename] || {
        title: "A Secret Memory ❤️",
        note: "Another little moment that belongs only to us."
      })
    };
  })
  .sort((a, b) => a.filename.localeCompare(b.filename));

export default function App() {
  const [page, setPage] = useState("home");
  useEffect(() => { document.title = page === "home" ? "My Love — Our Little Universe" : "Our Memories — My Love"; }, [page]);
  
  return <div className="app-shell">
    <MusicButton/>
    <AnimatePresence mode="wait">
      {page === "home" ? <HeartScene key="home" onOpen={() => setPage("memories")}/> : <Memories key="memories" onBack={() => setPage("home")}/>}
    </AnimatePresence>
  </div>;
}