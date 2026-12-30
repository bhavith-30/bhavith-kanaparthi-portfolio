
import { Search, Download } from "lucide-react";

export default function Navbar({ search, setSearch, resumeFile }) {
  return (
    <nav className="navbar">
      <div className="nav-logo">BHAVITH KANAPARTHI</div>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#about">About</a>
      </div>

      <div className="nav-right">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <a
          href={resumeFile}
          download
          className="resume-btn"
        >
          <Download size={17} />
          Resume
        </a>
      </div>
    </nav>
  );
}
