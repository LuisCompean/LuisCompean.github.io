
import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import {
  UserRound,
  Code2,
  Rocket,
  Github,
  Linkedin,
  FileText,
  Menu,
  X,
  Moon,
  Sun,
} from "lucide-react";
import "./App.css";

function Sidebar({ closeMenu }) {
  return (
    <aside className="sidebar">
      <h2>Main</h2>

      <NavLink to="/" end onClick={closeMenu}>
        <UserRound /> About
      </NavLink>
      <NavLink to="/projects" onClick={closeMenu}>
        <Code2 /> Projects
      </NavLink>
      <NavLink to="/skills" onClick={closeMenu}>
        <Rocket /> Skills
      </NavLink>

      <hr />
      <h2>Social Links</h2>

      <a href="https://github.com/LuisCompean" target="_blank" rel="noreferrer">
        <Github /> GitHub
      </a>
      <a href="#" onClick={(e) => e.preventDefault()}>
        <Linkedin /> LinkedIn (add profile)
      </a>
      <a href="#" onClick={(e) => e.preventDefault()}>
        <FileText /> Resume (coming soon)
      </a>
    </aside>
  );
}

function About() {
  return (
    <section className="page">
      <div className="intro">
        <div className="profile-placeholder">LC</div>
        <div>
          <h1>I'm Luis Compean</h1>
          <p className="subtitle">
            Computer Science | Data & Reporting | Information Technology
          </p>
          <p>
            I'm building my career in technology, with interests in data,
            reporting, IT, and cybersecurity. Welcome to my portfolio.
          </p>
          <h2>Additional Info</h2>
          <p>GitHub: LuisCompean</p>
          <p>Email: Add your professional email</p>
        </div>
      </div>

      <hr />
      <h2>Education</h2>
      <div className="content-card">
        <h3>Computer Science</h3>
        <p>Add your university, degree details, and graduation date here.</p>
      </div>

      <hr />
      <h2>Experience</h2>
      <div className="content-card">
        <h3>Professional Experience</h3>
        <p>We'll add your work history and relevant responsibilities here.</p>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="page">
      <h1>Projects</h1>
      <p className="subtitle">A collection of projects I'm building and learning from.</p>

      <div className="content-card">
        <h3>Projects coming soon</h3>
        <p>We'll showcase your strongest technical and data-related projects here.</p>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="page">
      <h1>Skills</h1>
      <p className="subtitle">Technologies and areas I'm developing experience in.</p>

      <div className="content-card">
        <h3>Technical Skills</h3>
        <div className="tags">
          {["Python", "Java", "SQL", "Excel", "Data Analysis", "Cybersecurity", "Git", "Linux"].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
        <p className="note">
          These are starter categories, not verified proficiency claims.
          We'll adjust this list to reflect your actual skills.
        </p>
      </div>
    </section>
  );
}

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className={`app ${dark ? "dark" : "light"}`}>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>

        <button className="theme-toggle" onClick={() => setDark(!dark)}>
          {dark ? <Sun /> : <Moon />}
        </button>

        {menuOpen && (
          <div className="overlay" onClick={() => setMenuOpen(false)} />
        )}

        <div className="desktop-sidebar">
          <Sidebar />
        </div>

        <div className={`mobile-sidebar ${menuOpen ? "open" : ""}`}>
          <Sidebar closeMenu={() => setMenuOpen(false)} />
        </div>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
