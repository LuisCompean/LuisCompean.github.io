import { useState } from "react";
import profilePic from "./assets/pro-pfp.png";
import resumePDF from "./assets/Resume_LFCompean.pdf";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import {
  UserRound,
  Code2,
  Rocket,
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

      <a
        href="https://github.com/LuisCompean"
        target="_blank"
        rel="noreferrer"
      >
        <Code2 /> GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/luis-compean0613/"
        target="_blank"
        rel="noreferrer"
      >
        <UserRound /> LinkedIn
      </a>

      <a
        href={resumePDF}
        target="_blank"
        rel="noreferrer"
      >
        <FileText /> Resume
      </a>
    </aside>
  );
}

function About() {
  return (
    <section className="page">
      <div className="intro">
        <img
          src={profilePic}
          alt="Luis Compean"
          className="profile-picture"
        />

        <div>
          <h1>I'm Luis Compean</h1>
          <p className="subtitle">
            Computer Science Graduate | Data Analysis | AI & Machine Learning | Cybersecurity
          </p>

          <p>
            I'm a Computer Science graduate from the University of Texas at
            Arlington with an interest in cybersecurity, data analysis, and AI related technology. 
            I enjoy solving challenges related to technology systems and contributing to an organization's success.
          </p>

          <h2>Additional Info</h2>
          <p>Location: Dallas–Fort Worth, Texas</p>

          <p>
            Email:{" "}
            <a href="mailto:fernando.compean0613@gmail.com">
              fernando.compean0613@gmail.com
            </a>
          </p>

          <p>
            GitHub:{" "}
            <a
              href="https://github.com/LuisCompean"
              target="_blank"
              rel="noreferrer"
            >
              github.com/LuisCompean
            </a>
          </p>
        </div>
      </div>

      <hr />

      <h2>Education</h2>
      <div className="content-card">
        <h3>University of Texas at Arlington</h3>
        <p>Bachelor's Degree in Computer Science</p>
        <p>Graduated: May 2026</p>
        <p>GPA: 3.74</p>
      </div>

      <hr />

      <h2>Work Experience</h2>
      <div className="content-card">
        <h3>Aircraft Fueler</h3>
        <p><strong>Menzies Aviation</strong></p>
        <p>July 2026 – Present</p>
        <p>
          Support aircraft fueling and airport ground operations in a
          safety-sensitive environment, following operational procedures
          and maintaining attention to detail.
        </p>
      </div>
    </section>
  );
}

function Projects() {
  const projects = [
    {
      title: "GI Health Tracking App",
      status: "Completed",
      description:
        "Collaborated with a six-member team to design and develop an offline-first Android application for a real-world sponsor and client. The application enables users to track food intake, symptoms, weight, and digestive health data.",
      highlights: [
        "Developed historical search functionality to help users review previous health records.",
        "Built trend visualization features to help users identify symptom and dietary patterns over time.",
        "Implemented PDF report generation, allowing users to export structured health summaries for healthcare providers.",
      ],
      technologies: ["Kotlin", "Android", "SQLite", "PDF Generation"],
    },
    {
      title: "Weather Prediction Using Machine Learning",
      status: "In Progress",
      description:
        "Developing a machine learning project to analyze historical weather data and predict future weather conditions using Python and predictive modeling techniques.",
      technologies: ["Python", "Machine Learning", "Pandas", "Data Analysis"],
    },
    {
      title: "Cybersecurity Home Lab",
      status: "Planned",
      description:
        "Planning a hands-on cybersecurity lab to explore network security, Linux administration, system monitoring, and basic threat detection.",
      technologies: ["Linux", "Networking", "Cybersecurity", "Security Monitoring"],
    },
  ];

  return (
    <section className="page">
      <h1>Projects</h1>
      <p className="subtitle">
        A collection of independent and academic engineering projects
        and learning more about technological systems.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="content-card project-card" key={project.title}>
            <span className="project-status">{project.status}</span>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            {project.highlights && (
              <ul className="project-highlights">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            )}

            <div className="tags">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


function Skills() {
  return (
    <section className="page">
      <h1>Skills</h1>
      <p className="subtitle">
        Technologies and areas I'm developing experience in.
      </p>

      {/* Technical Skills */}
      <div className="content-card">
        <h3>Technical Skills</h3>
        <div className="tags">
          {[
            "Python",
            "Java",
            "C/C++",
            "SQL",
            "Excel",
            "Data Analysis",
            "Cybersecurity",
            "Git/GitHub",
            "REST APIs",
            "Room",
            "React",
            "NumPy",
            "TensorFlow",
            "Docker",
            "Linux",
          ].map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </div>

      {/* Related Coursework */}
      <div className="content-card">
        <h3>Related Coursework</h3>
        <div className="tags">
          {[
            "Data Structures & Algorithms",
            "Database Systems",
            "Operating Systems",
            "Computer Networks",
            "Software Engineering",
            "Principles of Artificial Intelligence",
            "Machine Learning",
            "Secure Programming",
          ].map((course) => (
            <span key={course}>{course}</span>
          ))}
        </div>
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
