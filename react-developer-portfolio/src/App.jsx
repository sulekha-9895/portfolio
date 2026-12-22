import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Code2,
  BriefcaseBusiness, GraduationCap, Sparkles, ExternalLink, Download,
  MapPin, Send, Filter, CalendarDays, UserRound, Layers3
} from "lucide-react";

// EDIT THESE DETAILS to personalize your portfolio.
const profile = {
  name: "Sulekha vh",
  role: "Aspiring Software Developer",
  location: " Kochi,Kerala, India",
  email: "sulekhavh9895@gmail.com",
  linkedin: "https://www.linkedin.com/in/sulekha-v-h",
  github: "https://github.com/sulekha-9895",
  photo: "/profile.jpg", // Put your professional photo in the public folder and name it profile.jpg
  resume: "/Suluu-CV.pdf", // Put your CV PDF in the public folder and name it Suluu-CV.pdf
  intro: "I am a BCA graduate interested in building useful, user-friendly web applications. I enjoy learning new technologies and turning ideas into practical projects."
};

const skills = [
  { group: "Programming", items: ["Python", "JavaScript", "PHP","C","C++"] },
  { group: "Web development", items: ["HTML5", "CSS3", "React.js","JQuery","Ajax","Angular","Bootstrap", "Django","Flask", ] },
  { group: "Database & tools", items: ["MySQL", "MongoDB","MYSQL", "Git", "GitHub", "VS Code"] },
   { group:"Data science" , items:["NumPy","SciPY","Pandas","Matplotlib","Plotly","Seaborn","Scikit-Learning","Machine Learning"] }

];

// Existing projects are retained. Add your real GitHub/demo URLs when available.
const projects = [
  {
    number: "01", name: "Student Portal", category: "Web Application",
    description: "A Django-based student portal designed to bring academic information and student-related activities together in one place.",
    details: "A full-stack academic portal project developed with Django. The project explores role-based access for administrators, faculty, students and parents, along with academic information management. Update this description to match the exact modules in your final version.",
    technologies: ["Python", "Django", "HTML", "CSS", "JavaScript"], github: "", demo: ""
  },
  {
    number: "02", name: "GlucoTrack", category: "Web Application",
    description: "A blood glucose tracking system developed using PHP and MySQL.",
    details: "A web-based project focused on recording and managing blood glucose information. Built using PHP, MySQL, HTML and CSS. Add any additional functions you personally implemented before publishing.",
    technologies: ["PHP", "MySQL", "HTML", "CSS"], github: "", demo: ""
  },
  {
    number: "03", name: "Lifesure – Insurance Management System", category: "Management System",
    description: "An insurance claim management system developed using Python and Django.",
    details: "A Django-based insurance claim management project. It demonstrates full-stack web development concepts using Python, Django, templates and database-backed application workflows. Add exact policy, customer or claim features only if they are included in your project.",
    technologies: ["Python", "Django", "HTML", "CSS", "JavaScript"], github: "", demo: ""
  }
];

const certificates = [
  { name: "Python Full Stack Development Training", issuer: "Right Soft Options Institute", detail: "Completed training" },
  { name: "Skill Champion – ASAP Circle Campaign", issuer: "ASAP Circle Campaign", detail: "Skill Champion of College" }
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } }
};

function Reveal({ children, className = "", delay = 0 }) {
  return <motion.div className={className} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} transition={{ delay }}>{children}</motion.div>;
}

function Counter({ value, label, suffix = "" }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let frame;
    let start;
    const duration = 1200;
    const step = (time) => {
      if (!start) start = time;
      const progress = Math.min((time - start) / duration, 1);
      setCount(Math.floor(progress * value));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value]);
  return <div className="stat-card"><strong>{count}{suffix}</strong><span>{label}</span></div>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [photoFailed, setPhotoFailed] = useState(false);
  const [pageKey, setPageKey] = useState(0);
  const closeMenu = () => setMenuOpen(false);

  const navItems = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Certificates", "#certificates"], ["Contact", "#contact"]];
  const filters = ["All", "Web Application", "Management System"];
  const filteredProjects = useMemo(() => activeFilter === "All" ? projects : projects.filter(p => p.category === activeFilter), [activeFilter]);

  useEffect(() => {
    const onHash = () => setPageKey(k => k + 1);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

const submitContact = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
     "https://sulekha-portfolio-backend.onrender.com/api/contact/submit/",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.message || "Unable to send your message.");
      return;
    }

    alert("Thank you! Your message has been submitted successfully.");

    setForm({
      name: "",
      email: "",
      message: "",
    });

  } catch (error) {
    alert("Could not connect to the server. Please try again.");
    console.error(error);
  }
};

  return (
    <>
      <div className="particle-field" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => <span key={i} style={{ left: `${(i * 41) % 100}%`, top: `${(i * 67) % 100}%`, "--duration": `${8 + (i % 7)}s`, "--delay": `${i * -0.4}s` }} />)}
      </div>
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S</span><span>SULEKHA VH<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={22} /> : <Menu size={22} />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <AnimatePresence mode="wait">
        <motion.main key={pageKey} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.28 }}>
          <section className="hero section-wrap" id="home">
            <div className="hero-copy">
              <div className="availability"><span /> OPEN TO OPPORTUNITIES</div>
              <p className="hero-kicker">HELLO, I'M</p>
              <h1>{profile.name}<span className="logo-dot">✦</span></h1>
              <h2><TypingText /></h2>
              <p className="hero-description">{profile.intro}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
                <a className="button button-quiet" href={profile.resume} download><Download size={16} /> Download CV</a>
              </div>
              <div className="hero-socials">
                <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19} /></a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19} /></a>
                <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={19} /></a>
              </div>
            </div>
            <div className="hero-art">
              <div className="photo-ring">
                {!photoFailed ? <img src={profile.photo} alt={`${profile.name} professional portrait`} onError={() => setPhotoFailed(true)} /> : <div className="photo-placeholder"><UserRound size={78} /><span>Add your photo</span></div>}
              </div>
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="floating-chip chip-top"><Code2 size={16} /> Code & create</div>
              <div className="floating-chip chip-bottom"><Sparkles size={16} /> Always learning</div>
            </div>
            <a href="#about" className="scroll-note"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
          </section>

          <section className="section-wrap content-section" id="about">
            <Reveal><SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curious mind. Creative builder." text="A quick introduction to who I am and what I enjoy doing." /></Reveal>
            <div className="about-grid">
              <Reveal className="about-card"><div className="about-icon"><GraduationCap size={23} /></div><h3>Education</h3><p><strong>Bachelor of Computer Applications (BCA)</strong></p><p className="muted">Graduated in 2026</p></Reveal>
              <Reveal className="about-card about-main" delay={0.1}><span className="eyebrow">MY APPROACH</span><h3>Learning by building.</h3><p>{profile.intro} I am looking for an opportunity where I can contribute, improve my development skills, and grow as a software professional.</p><div className="about-facts"><span><BriefcaseBusiness size={16} /> Entry-level developer</span><span><Code2 size={16} /> Web development</span></div></Reveal>
            </div>
            <div className="stats-grid"><Counter value={3} label="Projects" /><Counter value={10} label="Technologies" suffix="+" /><Counter value={2026} label="Graduate" /></div>
          </section>

          <section className="section-wrap content-section" id="skills">
            <Reveal><SectionHeading eyebrow="WHAT I WORK WITH" title="Skills & technologies" text="Technologies I have learned or used in my projects." /></Reveal>
            <div className="skills-grid">{skills.map((skill, i) => <Reveal className="skill-card" delay={i * 0.08} key={skill.group}><h3>{skill.group}</h3><div className="skill-tags">{skill.items.map(item => <span key={item}>{item}</span>)}</div></Reveal>)}</div>
          </section>

          <section className="section-wrap content-section" id="projects">
            <Reveal><SectionHeading eyebrow="SELECTED WORK" title="Projects I've worked on" text="Explore the applications I have developed and the technologies used." /></Reveal>
            <div className="filter-row"><span><Filter size={15} /> Filter projects</span>{filters.map(filter => <button key={filter} className={activeFilter === filter ? "filter-button active" : "filter-button"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div>
            <motion.div layout className="projects-grid">
              <AnimatePresence mode="popLayout">{filteredProjects.map(project => (
                <motion.article layout key={project.number} className="project-card" initial={{ opacity: 0, scale: 0.94, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.94 }} transition={{ duration: 0.25 }}>
                  <div className="project-top"><span className="project-number">{project.number} / 03</span><span className="project-category">{project.category}</span></div>
                  <div className="project-visual"><Code2 size={43} strokeWidth={1.2} /><span>{project.name}</span></div>
                  <div className="project-info"><h3>{project.name}</h3><p>{project.description}</p><div className="project-tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
                    <div className="project-links"><button onClick={() => setSelectedProject(project)}>View details <ArrowUpRight size={15} /></button>{project.github ? <a href={project.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={15} /></a> : <span className="link-placeholder">GitHub link coming soon</span>}</div>
                  </div>
                </motion.article>
              ))}</AnimatePresence>
            </motion.div>
          </section>

          <section className="section-wrap content-section" id="certificates">
            <Reveal><SectionHeading eyebrow="LEARNING & GROWTH" title="Certificates & achievements" text="Training and achievements that support my development journey." /></Reveal>
            <div className="certificate-list">{certificates.map((certificate, index) => <Reveal className="certificate-row" key={certificate.name}><div className="certificate-number">0{index + 1}</div><div><h3>{certificate.name}</h3><p>{certificate.issuer} · {certificate.detail}</p></div><Sparkles className="certificate-spark" size={20} /></Reveal>)}</div>
          </section>

          <section className="section-wrap contact-section" id="contact">
            <Reveal><div className="contact-panel"><span className="eyebrow">HAVE AN OPPORTUNITY?</span><h2>Let's build something<br /><span className="purple">meaningful.</span></h2><p>I'm interested in entry-level software development opportunities and connecting with people in tech.</p>
              <form className="contact-form" onSubmit={submitContact}><div className="form-row"><label>Your name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Enter your name" /></label><label>Your email<input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Enter your email" /></label></div><label>Message<textarea required rows="4" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Write your message..." /></label><button className="button button-primary" type="submit">Send message <Send size={16} /></button><p className="form-note">Your message will be securely submitted and stored for review.</p></form>
              <div className="contact-details"><a href={`mailto:${profile.email}`}><Mail size={17} /> {profile.email}</a><span><MapPin size={16} /> {profile.location}</span></div>
            </div></Reveal>
          </section>
        </motion.main>
      </AnimatePresence>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S</span><span>PORTFOLIO<span className="brand-dot">.</span></span></a><p>Designed & built with care · © {new Date().getFullYear()} {profile.name}</p><a href="#home" className="back-top">Back to top ↑</a></footer>

      <AnimatePresence>{selectedProject && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedProject(null)}><motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" initial={{ opacity: 0, y: 25, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 15, scale: 0.97 }} onClick={e => e.stopPropagation()}><button className="modal-close" aria-label="Close details" onClick={() => setSelectedProject(null)}><X size={20} /></button><span className="eyebrow">PROJECT DETAILS · {selectedProject.number}</span><h2 id="modal-title">{selectedProject.name}</h2><p>{selectedProject.details}</p><h3><Layers3 size={17} /> Technologies used</h3><div className="project-tags">{selectedProject.technologies.map(t => <span key={t}>{t}</span>)}</div><button className="button button-primary modal-done" onClick={() => setSelectedProject(null)}>Close details</button></motion.div></motion.div>}</AnimatePresence>
    </>
  );
}

function TypingText() {
  const roles = ["Aspiring Software Developer", "Python Full Stack Developer", "Web Application Developer"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const current = roles[roleIndex];
    const delay = deleting ? 45 : 85;
    const timer = setTimeout(() => {
      if (!deleting && text === current) setTimeout(() => setDeleting(true), 950);
      else if (deleting && text === "") { setDeleting(false); setRoleIndex(i => (i + 1) % roles.length); }
      else setText(current.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);
  return <>{text}<span className="typing-cursor">|</span></>;
}

export default App;
