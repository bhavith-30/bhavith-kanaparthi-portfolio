
import { useState } from "react";
import Intro from "./components/Intro.jsx";
import Home from "./pages/Home.jsx";
import DataAnalytics from "./pages/DataAnalytics.jsx";
import AIEnthusiast from "./pages/AIEnthusiast.jsx";
import Recruiter from "./pages/Recruiter.jsx";
import "./index.css";

function App() {
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [showProfiles, setShowProfiles] = useState(false);

  const goBack = () => {
    setSelectedProfile(null);
    setShowProfiles(true);
  };

  if (!selectedProfile) {
    return (
      <Intro
        initialShowProfiles={showProfiles}
        onFinish={setSelectedProfile}
      />
    );
  }

  if (selectedProfile === "Data Analyst") {
    return <DataAnalytics onBack={goBack} />;
  }

  if (selectedProfile === "AI Enthusiast") {
    return <AIEnthusiast onBack={goBack} />;
  }

  if (selectedProfile === "Recruiter") {
  return (
    <Recruiter
      onBack={goBack}
      onOpenProfile={(profile) => setSelectedProfile(profile)}
    />
  );
}

  return <Home profile={selectedProfile} onBack={goBack} />;
}

export default App;
