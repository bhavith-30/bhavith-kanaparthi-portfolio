
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

function ProfileIcon({ type }) {
  const common = {
    width: 68,
    height: 68,
    viewBox: "0 0 64 64",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };

  if (type === "developer") {
    return (
      <svg {...common}>
        <rect x="9" y="10" width="46" height="33" rx="4" />
        <path d="M22 52h20M32 43v9" />
        <path d="m25 22-7 6 7 6M39 22l7 6-7 6M35 20l-6 17" />
      </svg>
    );
  }

  if (type === "analyst") {
    return (
      <svg {...common}>
        <path d="M10 53h46" />
        <rect x="15" y="32" width="9" height="21" rx="2" />
        <rect x="29" y="20" width="9" height="33" rx="2" />
        <rect x="43" y="11" width="9" height="42" rx="2" />
        <path d="m15 23 12-9 11 3 12-9" />
      </svg>
    );
  }

  if (type === "ai") {
    return (
      <svg {...common}>
        <circle cx="32" cy="32" r="20" />
        <circle cx="32" cy="32" r="8" />
        <circle cx="12" cy="14" r="4" />
        <circle cx="52" cy="14" r="4" />
        <circle cx="12" cy="50" r="4" />
        <circle cx="52" cy="50" r="4" />
        <path d="m16 17 9 9M48 17l-9 9M16 47l9-9M48 47l-9-9" />
        <path d="M32 5v7M32 52v7" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="9" y="21" width="46" height="33" rx="4" />
      <path d="M24 21v-7h16v7" />
      <path d="M9 33h46M27 33v5h10v-5" />
    </svg>
  );
}

export default function Intro({ onFinish, initialShowProfiles = false }) {
  const [showProfiles, setShowProfiles] = useState(initialShowProfiles);

  const profiles = [
    {
      name: "Developer",
      type: "developer",
      subtitle: "Software & Web Development"
    },
    {
      name: "Data Analyst",
      type: "analyst",
      subtitle: "Data & Business Intelligence"
    },
    {
      name: "AI Enthusiast",
      type: "ai",
      subtitle: "Artificial Intelligence & ML"
    },
    {
      name: "Recruiter",
      type: "recruiter",
      subtitle: "Professional Portfolio"
    }
  ];

  return (
    <AnimatePresence mode="wait">
      {!showProfiles ? (
        <motion.div
          key="intro"
          className="intro-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
        >
          <motion.h1
            className="intro-logo"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            BHAVITH<span> KANAPARTHI</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            EXPLORE MY PROFESSIONAL WORLD
          </motion.p>

          <motion.button
            className="intro-btn"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            onClick={() => setShowProfiles(true)}
          >
            START EXPLORING
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          key="profiles"
          className="profile-screen"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="profile-screen-label">BHAVITH KANAPARTHI</span>

          <h1>Explore My Profiles</h1>

          <p className="profile-screen-subtitle">
            Select an area to explore my experience and projects.
          </p>

          <div className="profile-list">
            {profiles.map((profile, index) => (
              <motion.div
                key={profile.name}
                className="profile-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -7 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onFinish(profile.name)}
              >
                <div className={`profile-avatar profile-avatar-${profile.type}`}>
                  <ProfileIcon type={profile.type} />
                </div>

                <p>{profile.name}</p>

                <span className="profile-description">
                  {profile.subtitle}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
