import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [typedText, setTypedText] = useState("");
  const year = new Date().getFullYear();

  // TYPING EFFECT
  useEffect(() => {
    const words = [
      "Full Stack Web Developer",
      "MERN Stack Developer",
      "Web Developer",
      "Frontend Developer",
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeout;

    const typeEffect = () => {
      const currentWord = words[wordIndex];

      if (deleting) {
        charIndex--;
      } else {
        charIndex++;
      }

      setTypedText(currentWord.substring(0, charIndex));

      let speed = deleting ? 50 : 100;

      if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        speed = 400;
      }

      timeout = setTimeout(typeEffect, speed);
    };

    typeEffect();

    return () => clearTimeout(timeout);
  }, []);

  // SCROLL PROGRESS
  useEffect(() => {
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;

      if (max > 0) {
        setProgress((window.scrollY / max) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // SCROLL REVEAL
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    document.querySelectorAll(".reveal").forEach((element) => {
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // CLOSE MOBILE MENU
  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* ================= SCROLL PROGRESS ================= */}
      <div
        className="progress"
        id="progress"
        aria-hidden="true"
        style={{ width: `${progress}%` }}
      />

      {/* ================= NAVBAR ================= */}
      <header className="navbar" id="navbar">
        <a
          className="brand"
          href="#home"
          aria-label="Jitendra Rajpurohit - Home"
        >
          <span>J</span>
          Jitendra
        </a>

        <button
          className="menu-btn"
          id="menuBtn"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <i
            className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`}
            aria-hidden="true"
          />
        </button>

        <nav
          id="navLinks"
          aria-label="Main navigation"
          className={menuOpen ? "active" : ""}
        >
          <a href="#home" onClick={closeMenu}>
            Home
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a href="#experience" onClick={closeMenu}>
            Experience
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#certifications" onClick={closeMenu}>
            Certifications
          </a>
          <a href="#education" onClick={closeMenu}>
            Education
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>

        <a className="nav-cta" href="/Resume/resume.html">
          <i className="fa-regular fa-file-lines" aria-hidden="true" />
          Resume
        </a>
      </header>

      <main>
        {/* ================= HERO ================= */}
        <section className="hero section" id="home">
          <div className="hero-content reveal">
            <p className="eyebrow">
              <span aria-hidden="true" />
              Open to Web Development Internship Opportunities
            </p>

            <h1>
              Hi, I'm
              <strong>Jitendra Rajpurohit</strong>
              <br />
              <span className="gradient-text typing-text">{typedText}</span>
              <span className="typing-cursor">|</span>
            </h1>

            <p className="hero-text">
              I am a BCA student focused on building responsive, practical and
              user-friendly web applications using modern frontend and backend
              technologies.
            </p>

            <div className="hero-actions">
              <a className="btn primary" href="#projects">
                View My Work
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>

              <a className="btn secondary" href="/Resume/resume.html">
                <i className="fa-solid fa-file-lines" aria-hidden="true" />
                View Resume
              </a>
            </div>

            <div className="socials">
              <a
                href="mailto:jitendrarajpurohit005@gmail.com"
                aria-label="Send email to Jitendra"
              >
                <i className="fa-solid fa-envelope" aria-hidden="true" />
              </a>

              <a
                href="https://www.linkedin.com/in/jitendra-rajpurohit05"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jitendra's LinkedIn profile"
              >
                <i className="fa-brands fa-linkedin-in" aria-hidden="true" />
              </a>

              <a
                href="https://github.com/Jitendra-razz05"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Jitendra's GitHub profile"
              >
                <i className="fa-brands fa-github" aria-hidden="true" />
              </a>

              <a
                href="https://youtube.com/@gaminghubyt05"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                title="YouTube"
              >
                <i className="fa-brands fa-youtube" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ================= HERO CODE CARD ================= */}
          <div className="hero-card reveal">
            <div className="glow" aria-hidden="true" />

            <div className="code-window">
              <div className="window-bar">
                <span aria-hidden="true" />
                <span aria-hidden="true" />
                <span aria-hidden="true" />

                <small>developer.js</small>
              </div>

              <pre>
                <code>
                  <span className="pink">const</span> developer = {"{"}
                  {"\n"}
                  {"  "}
                  <span className="key">name</span>:{" "}
                  <span className="string">"Jitendra"</span>,{"\n"}
                  {"  "}
                  <span className="key">role</span>:{" "}
                  <span className="string">"Full Stack Developer"</span>,{"\n"}
                  {"  "}
                  <span className="key">education</span>:{" "}
                  <span className="string">"BCA"</span>,{"\n"}
                  {"  "}
                  <span className="key">frontend</span>: [{"\n"}
                  {"    "}
                  <span className="string">"HTML"</span>,{"\n"}
                  {"    "}
                  <span className="string">"CSS"</span>,{"\n"}
                  {"    "}
                  <span className="string">"JavaScript"</span>
                  {"\n"}
                  {"  "}],
                  {"\n"}
                  {"  "}
                  <span className="key">backend</span>: [{"\n"}
                  {"    "}
                  <span className="string">"Node.js"</span>,{"\n"}
                  {"    "}
                  <span className="string">"Express.js"</span>
                  {"\n"}
                  {"  "}],
                  {"\n"}
                  {"  "}
                  <span className="key">database</span>: [{"\n"}
                  {"    "}
                  <span className="string">"MongoDB"</span>,{"\n"}
                  {"    "}
                  <span className="string">"MySQL"</span>
                  {"\n"}
                  {"  "}],
                  {"\n"}
                  {"  "}
                  <span className="key">goal</span>:{" "}
                  <span className="string">"Build useful products"</span>
                  {"\n"}
                  {"}"};
                </code>
              </pre>
            </div>
          </div>
        </section>

        {/* ================= ABOUT ================= */}
        <section className="section" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow">01 — About Me</p>

            <h2>
              Aspiring
              <span className="gradient-text"> Full Stack Web Developer. </span>
            </h2>
          </div>

          <div className="about-grid">
            <div className="about-copy reveal">
              <p>
                Motivated and enthusiastic aspiring Full Stack Developer
                currently pursuing a{" "}
                <strong>Bachelor of Computer Applications (BCA)</strong>.
                Skilled in HTML, CSS, and frontend development, with a strong
                interest in JavaScript and modern web technologies. Passionate
                about building responsive, user-friendly web applications and
                continuously improving technical and problem-solving skills.
                Seeking a Full Stack/Web Development internship to gain hands-on
                industry experience, contribute to real-world projects, and grow
                as a professional developer.
              </p>

              <p>
                I have developed <strong>SmartLink – URL Shortener</strong>, a
                full stack web project that converts long URLs into short links
                and includes QR code generation, click tracking, URL management,
                custom short codes and responsive design.
              </p>

              <div className="stats">
                <div>
                  <strong>2027</strong>
                  <span>Expected Graduation</span>
                </div>

                <div>
                  <strong>Full Stack</strong>
                  <span>Development Focus</span>
                </div>

                <div>
                  <strong>1+</strong>
                  <span>Major Full Stack Project</span>
                </div>
              </div>
            </div>

            <div className="about-panel reveal">
              <div className="mini-card">
                <i className="fa-solid fa-code" aria-hidden="true" />

                <div>
                  <strong>Clean Code</strong>
                  <span>Readable & structured development</span>
                </div>
              </div>

              <div className="mini-card">
                <i
                  className="fa-solid fa-mobile-screen-button"
                  aria-hidden="true"
                />

                <div>
                  <strong>Responsive UI</strong>
                  <span>Desktop, tablet & mobile friendly</span>
                </div>
              </div>

              <div className="mini-card">
                <i className="fa-solid fa-database" aria-hidden="true" />

                <div>
                  <strong>Backend + Database</strong>
                  <span>APIs, CRUD & database integration</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SKILLS ================= */}
        <section className="section" id="skills">
          <div className="section-heading reveal">
            <p className="eyebrow">02 — Skills</p>

            <h2>
              My
              <span className="gradient-text"> Technical Skills. </span>
            </h2>
          </div>

          <div className="skills-grid">
            {/* FRONTEND */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-brands fa-html5" aria-hidden="true" />
              </div>

              <h3>Frontend</h3>

              <p>HTML5, CSS3, JavaScript and responsive web design.</p>

              <div className="tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
              </div>
            </article>

            {/* BACKEND */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-brands fa-node-js" aria-hidden="true" />
              </div>

              <h3>Backend</h3>

              <p>
                Node.js and Express.js for server-side applications and REST
                APIs.
              </p>

              <div className="tags">
                <span>Node.js</span>
                <span>Express.js</span>
                <span>REST API</span>
              </div>
            </article>

            {/* DATABASE */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-solid fa-database" aria-hidden="true" />
              </div>

              <h3>Database</h3>

              <p>
                MongoDB and MySQL with CRUD and database integration concepts.
              </p>

              <div className="tags">
                <span>MongoDB</span>
                <span>MySQL</span>
                <span>CRUD</span>
              </div>
            </article>

            {/* TOOLS */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-brands fa-github" aria-hidden="true" />
              </div>

              <h3>Tools</h3>

              <p>
                Git, GitHub, VS Code, Vercel and AI-assisted development
                workflow.
              </p>

              <div className="tags">
                <span>Git</span>
                <span>GitHub</span>
                <span>VS Code</span>
              </div>
            </article>

            {/* PROGRAMMING */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-solid fa-laptop-code" aria-hidden="true" />
              </div>

              <h3>Programming</h3>

              <p>JavaScript, C, C++, Java and Python fundamentals.</p>

              <div className="tags">
                <span>JavaScript</span>
                <span>C++</span>
                <span>Python</span>
              </div>
            </article>

            {/* DESIGN */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-brands fa-figma" aria-hidden="true" />
              </div>

              <h3>Design</h3>

              <p>
                Figma and UI basics with focus on clean layouts and usability.
              </p>

              <div className="tags">
                <span>Figma</span>
                <span>UI</span>
                <span>UX Basics</span>
              </div>
            </article>
          </div>
        </section>

        {/* ================= INTERNSHIP EXPERIENCE ================= */}
        <section className="section experience-section" id="experience">
          <div className="section-heading reveal">
            <p className="eyebrow">MY EXPERIENCE</p>

            <h2>
              Internship <span className="gradient-text">Experience</span>
            </h2>

            <p>
              Practical exposure through internship programs and hands-on web
              development projects.
            </p>
          </div>

          <div className="experience-grid">
            {/* OASIS INFOBYTE */}
            <div className="experience-card reveal">
              <div className="experience-top">
                <div className="experience-icon">
                  <i className="fas fa-code" />
                </div>

                <span className="experience-badge">Remote Internship</span>
              </div>

              <h3>Web Development and Designing Intern</h3>

              <h4>Oasis Infobyte</h4>

              <p className="experience-description">
                Successfully completed web development internship tasks and
                gained practical experience in frontend development, responsive
                design and interactive web applications.
              </p>

              <ul className="experience-list">
                <li>
                  <i className="fas fa-check-circle" />
                  Developed responsive landing pages and personal portfolio.
                </li>

                <li>
                  <i className="fas fa-check-circle" />
                  Created interactive Calculator and To-Do applications.
                </li>

                <li>
                  <i className="fas fa-check-circle" />
                  Designed a Tribute Page using HTML and CSS.
                </li>
              </ul>

              <div className="experience-bottom">
                <div className="experience-tech">
                  <span>HTML</span>
                  <span>CSS</span>
                  <span>JavaScript</span>
                </div>

                <a
                  href="/certificate/Completion-Certificate-OasisInfoByte.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-btn"
                >
                  <i className="fas fa-certificate" />
                  View Certificate
                  <i className="fas fa-arrow-up-right-from-square" />
                </a>

                <a
                  href="https://github.com/Jitendra-razz05/Jitendra-OasisInfobyte-Tasks-WebDev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-btn"
                >
                  <i className="fa-brands fa-github" />
                  GitHub Repository
                  <i className="fas fa-arrow-up-right-from-square" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PROJECTS ================= */}
        <section className="section projects-section" id="projects">
          <div className="section-heading reveal">
            <p className="eyebrow">03 — Projects</p>

            <h2>
              Things I've
              <span className="gradient-text">built.</span>
            </h2>

            <p>
              A collection of projects built to strengthen my frontend, backend,
              database, and problem-solving skills.
            </p>
          </div>

          {/* ================= PROJECT 01 ================= */}
          <article className="project-card reveal">
            <div className="project-visual">
              <div className="project-ui">
                <div className="mock-top">
                  <span>SmartLink</span>
                  <span className="dot" aria-hidden="true" />
                </div>

                <div className="mock-box">
                  https://example.com/very-long-url...
                </div>

                <div className="mock-short">
                  <span>smart.link/a8K2x</span>
                  <button type="button">Copy</button>
                </div>

                <div className="mock-stats">
                  <span>
                    <b>QR</b>Generate
                  </span>
                  <span>
                    <b>12</b>Clicks
                  </span>
                  <span>
                    <b>AI</b>Category
                  </span>
                </div>
              </div>
            </div>

            <div className="project-info">
              <p className="project-number">PROJECT 01</p>

              <h3>SmartLink — URL Shortener</h3>

              <p>
                A full stack URL-shortening application that converts long URLs
                into short links and provides URL management, click tracking, QR
                generation, copy/download functionality and category handling.
              </p>

              <ul className="project-features">
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" />{" "}
                  Responsive HTML/CSS/JavaScript frontend
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" /> Node.js
                  + Express.js backend
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" /> MongoDB
                  data storage and CRUD
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" /> QR
                  code, custom short code & click tracking
                </li>
              </ul>

              <div className="project-tech">
                <span>JavaScript</span>
                <span>Node.js</span>
                <span>Express.js</span>
                <span>MongoDB</span>
              </div>

              <div className="project-links">
                <a
                  href="https://github.com/Jitendra-razz05/SmartLink-URL-Shortener"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                  <i className="fa-brands fa-github" aria-hidden="true" />
                </a>

                <a
                  href="https://smart-link-url-shortener-omega.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </article>

          {/* ================= PROJECT 02 ================= */}
          <article className="project-card reveal">
            <div className="project-visual">
              <div className="project-ui">
                <div className="mock-top">
                  <span>Calculator</span>
                  <span className="dot" aria-hidden="true" />
                </div>

                <div className="mock-box">125 × 8 + 50</div>

                <div className="mock-short">
                  <span>1050</span>
                  <button type="button">=</button>
                </div>

                <div className="mock-stats">
                  <span>
                    <b>+</b>Add
                  </span>
                  <span>
                    <b>−</b>Subtract
                  </span>
                  <span>
                    <b>×</b>Multiply
                  </span>
                </div>
              </div>
            </div>

            <div className="project-info">
              <p className="project-number">PROJECT 02 — MINI PROJECT</p>

              <h3>JavaScript Calculator</h3>

              <p>
                A responsive calculator mini project built using HTML, CSS, and
                JavaScript. It performs basic arithmetic operations with an
                interactive and user-friendly interface.
              </p>

              <ul className="project-features">
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" />{" "}
                  Addition, subtraction, multiplication and division
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" />{" "}
                  Percentage calculation
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" /> Clear
                  and delete functionality
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true" />{" "}
                  Interactive buttons and JavaScript DOM manipulation
                </li>
              </ul>

              <div className="project-tech">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>DOM</span>
              </div>

              <div className="project-links">
                <a
                  href="https://github.com/Jitendra-razz05/Calculator-miniproject"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                  <i className="fa-brands fa-github" aria-hidden="true" />
                </a>

                <a
                  href="https://calculator-miniproject.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Live Demo
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </article>
        </section>

        {/* ================= CERTIFICATIONS ================= */}
        <section className="section" id="certifications">
          <div className="section-heading reveal">
            <p className="eyebrow">04 — Certifications</p>

            <h2>
              My
              <span className="gradient-text"> Certifications. </span>
            </h2>

            <p>
              Completed industry-relevant courses to strengthen my cloud and
              full stack web development knowledge.
            </p>
          </div>

          <div className="skills-grid">
            {/* FOUNDATIONS OF CODING */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-solid fa-code" aria-hidden="true" />
              </div>

              <h3>Foundations of Coding: Full-Stack</h3>

              <p>
                <strong>Microsoft | Coursera</strong>
                <br />
                Completed October 20, 2026. Gained foundational knowledge of
                full-stack development concepts, coding fundamentals, and web
                development.
              </p>

              <div className="tags">
                <span>Full Stack</span>
                <span>Coding Fundamentals</span>
                <span>Web Development</span>
                <span>Microsoft</span>
                <span>Certificate: 6YQ6GXMH6P3Q</span>
              </div>

              <div className="project-links">
                <a
                  href="https://coursera.org/verify/6YQ6GXMH6P3Q"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Certificate
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>

            {/* GENERATIVE AI */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-solid fa-brain" aria-hidden="true" />
              </div>

              <h3>Foundations in Generative AI</h3>

              <p>
                <strong>IBM SkillsBuild</strong>
                <br />
                Completed October 15, 2026. Gained foundational knowledge of
                Generative AI concepts, artificial intelligence technologies,
                and their applications.
              </p>

              <div className="tags">
                <span>Generative AI</span>
                <span>Artificial Intelligence</span>
                <span>IBM SkillsBuild</span>
                <span>AI Fundamentals</span>
                <span>Certificate: (AIM-COURSE_3955079)</span>
              </div>

              <div className="project-links">
                <a
                  href="/certificate/Foundations%20in%20Generative%20AI.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Certificate
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>

            {/* AWS CERTIFICATION */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-brands fa-aws" aria-hidden="true" />
              </div>

              <h3>AWS Cloud Practitioner Essentials</h3>

              <p>
                <strong>AWS Training &amp; Certification</strong>
                <br />
                Completed September 27, 2026. Covered foundational AWS Cloud
                concepts, core services, security, architecture, and pricing.
              </p>

              <div className="tags">
                <span>AWS</span>
                <span>Cloud Computing</span>
                <span>Cloud Fundamentals</span>
                <span>Cloud Fundamentals</span>
              </div>

              <div className="project-links">
                <a
                  href="/certificate/AWS%20CEFT.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Certificate
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>

            {/* SIMPLILEARN CERTIFICATION */}
            <article className="skill-card reveal">
              <div className="icon">
                <i className="fa-solid fa-code" aria-hidden="true" />
              </div>

              <h3>Free Full Stack Developer Course</h3>

              <p>
                <strong>Simplilearn SkillUp</strong>
                <br />
                Completed September 16, 2026. Strengthened foundational
                knowledge of frontend, backend, and modern full stack web
                development concepts.
              </p>

              <div className="tags">
                <span>Full Stack</span>
                <span>Web Development</span>
                <span>Certificate: 10738863</span>
              </div>

              <div className="project-links">
                <a
                  href="https://simpli-web.app.link/e/WE5pbqauN6b"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Certificate
                  <i
                    className="fa-solid fa-arrow-up-right-from-square"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section className="section" id="education">
          <div className="section-heading reveal">
            <p className="eyebrow">05 — Education</p>

            <h2>
              My
              <span className="gradient-text"> learning journey. </span>
            </h2>
          </div>

          <div className="timeline reveal">
            {/* BCA */}
            <div className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />

              <div className="timeline-date">Expected 2027</div>

              <div className="timeline-content">
                <h3>Bachelor of Computer Applications (BCA)</h3>

                <p>Mohanlal Sukhadia University, Udaipur</p>

                <small>
                  Focus: Computer Applications, Programming & Web Development
                </small>
              </div>
            </div>

            {/* 12TH */}
            <div className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />

              <div className="timeline-date">RBSE</div>

              <div className="timeline-content">
                <h3>12th</h3>

                <p>Babulal Shivlal Jhagodar, Pindwada</p>
              </div>
            </div>

            {/* 10TH */}
            <div className="timeline-item">
              <span className="timeline-dot" aria-hidden="true" />

              <div className="timeline-date">RBSE</div>

              <div className="timeline-content">
                <h3>10th</h3>

                <p>Govt. Sr. Sec. School, Jhadoli</p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section className="section contact-section" id="contact">
          <div className="section-heading reveal">
            <p className="eyebrow">06 — Contact</p>

            <h2>
              Let's build something
              <span className="gradient-text"> useful. </span>
            </h2>

            <p>
              Have an internship opportunity, project idea or collaboration in
              mind? Send me a message.
            </p>
          </div>

          <div className="contact-grid">
            {/* CONTACT INFORMATION */}
            <div className="contact-info reveal">
              <a
                className="contact-item"
                href="mailto:jitendrarajpurohit005@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-solid fa-envelope" aria-hidden="true" />

                <div>
                  <small>Email</small>
                  <strong>jitendrarajpurohit005@gmail.com</strong>
                </div>
              </a>

              <a className="contact-item" href="tel:+916376343756">
                <i className="fa-solid fa-phone" aria-hidden="true" />

                <div>
                  <small>Phone</small>
                  <strong>+91 63763 43756</strong>
                </div>
              </a>

              <div className="contact-item">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />

                <div>
                  <small>Location</small>
                  <strong>Sirohi, Rajasthan, India</strong>
                </div>
              </div>

              <div className="contact-social">
                <a
                  href="https://www.linkedin.com/in/jitendra-rajpurohit05"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn
                </a>

                <a
                  href="https://github.com/Jitendra-razz05"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>

                <a
                  href="https://youtube.com/@gaminghubyt05"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  YouTube
                </a>
              </div>
            </div>

            {/* ================= CONTACT FORM ================= */}
            <form
              className="contact-form reveal"
              action="https://formsubmit.co/jitendrarajpurohit005@gmail.com"
              method="POST"
            >
              <input
                type="hidden"
                name="_next"
                value="https://portfolio-web-hazel-nine.vercel.app/thank-you.html"
              />
              <input type="hidden" name="_template" value="table" />

              <div className="form-row">
                <label>
                  Name
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    autoComplete="name"
                    minLength="2"
                    required
                  />
                </label>

                <label>
                  Email
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>

              <label>
                Subject
                <input
                  type="text"
                  name="subject"
                  placeholder="Internship / Project / Collaboration"
                  required
                />
              </label>

              <label>
                Message
                <textarea
                  name="message"
                  rows="6"
                  placeholder="Write your message..."
                  minLength="10"
                  required
                />
              </label>

              <button className="btn primary" type="submit">
                Send Message
                <i className="fa-solid fa-paper-plane" aria-hidden="true" />
              </button>

              <p className="form-note">
                Messages are sent to
                <strong> jitendrarajpurohit005@gmail.com </strong>.
              </p>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <div>
          <a className="brand" href="#home" aria-label="Back to home">
            <span>J</span>
            Jitendra
          </a>

          <p>
            © {year} Jitendra Rajpurohit. Built with HTML, CSS & JavaScript.
          </p>
        </div>

        <a className="back-top" href="#home">
          Back to top
          <i className="fa-solid fa-arrow-up" aria-hidden="true"></i>
        </a>
      </footer>
    </>
  );
}

export default App;
