
import { Play, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero({ onExplore }) {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      >
        <span className="hero-tag">BHAVITH KANAPARTHI</span>

        <h1>THE DEVELOPER<br />BEHIND THE CODE.</h1>

        <p className="hero-description">
          Hi, I'm Bhavith. A passionate developer interested
          in Python, Data Analytics, AI and Full Stack Development.
          Explore my journey through projects and technology.
        </p>

        <div className="hero-buttons">
          <button className="play-btn" onClick={onExplore}>
            <Play size={19} fill="black" /> Explore Projects
          </button>

          <a className="info-btn" href="#about">
            <Info size={19} /> More Info
          </a>
        </div>
      </motion.div>
    </section>
  );
}
