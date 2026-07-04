import React, { useEffect, useMemo, useRef, useState } from "react";
import Lenis from "lenis";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Github,
  Clapperboard,
  Instagram,
  Linkedin,
  Mail,
  RadioTower,
  Send,
  ShieldCheck,
  Terminal,
  Video,
  Zap,
} from "lucide-react";
import {
  SiCss,
  SiExpress,
  SiFramer,
  SiGreensock,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import profileImage from "./assets/sujal-profile.png";

gsap.registerPlugin(ScrollTrigger);

const bootLines = [
  "INITIALIZING DATABASE...",
  "Loading Identity...",
  "Decrypting Profile...",
  "Verifying User...",
  "ACCESS GRANTED",
];

const info = [
  ["ID", "SP_2004"],
  ["STATUS", "ONLINE"],
  ["LOCATION", "INDIA"],
  ["LEVEL", "CREATOR"],
  ["SPECIALIZATION", "FULL STACK"],
];

const skills = [
  ["HTML", SiHtml5],
  ["CSS", SiCss],
  ["JavaScript", SiJavascript],
  ["TypeScript", SiTypescript],
  ["React", SiReact],
  ["Next.js", SiNextdotjs],
  ["Node.js", SiNodedotjs],
  ["Express", SiExpress],
  ["MongoDB", SiMongodb],
  ["Tailwind", SiTailwindcss],
  ["GSAP", SiGreensock],
  ["Framer Motion", SiFramer],
  ["After Effects", Clapperboard],
  ["Premiere Pro", Video],
];

const projects = [
  {
    id: "CASE-017",
    title: "Neon Commerce Grid",
    status: "DEPLOYED",
    stack: "React / Tailwind / Stripe",
    progress: "89%",
  },
  {
    id: "CASE-024",
    title: "Creator Control Room",
    status: "ACTIVE",
    stack: "Next.js / MongoDB / GSAP",
    progress: "76%",
  },
  {
    id: "CASE-031",
    title: "Motion Brand Vault",
    status: "CLASSIFIED",
    stack: "After Effects / Premiere / Web",
    progress: "94%",
  },
];

const missions = [
  ["Mission 01", "Started Editing"],
  ["Mission 02", "Learned React"],
  ["Mission 03", "Freelance Clients"],
  ["Mission 04", "Full Stack"],
  ["Mission 05", "Future Goals"],
];

const services = [
  ["Web Development", "High-performance product interfaces with a cinematic edge."],
  ["UI/UX", "Premium systems, clean flows, and interaction-rich screens."],
  ["Motion Graphics", "Sharp title sequences, HUDs, kinetic edits, and brand motion."],
  ["Video Editing", "Story-led cuts with rhythm, polish, and digital energy."],
];

function BootLoader({ onDone }) {
  const [line, setLine] = useState(0);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const percentTimer = window.setInterval(() => {
      setPercent((value) => Math.min(value + Math.ceil(Math.random() * 9), 100));
    }, 130);
    const lineTimer = window.setInterval(() => {
      setLine((value) => Math.min(value + 1, bootLines.length - 1));
    }, 480);
    const doneTimer = window.setTimeout(onDone, 2850);
    return () => {
      window.clearInterval(percentTimer);
      window.clearInterval(lineTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <motion.div className="loader" exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.7 }}>
      <div className="loader__shell">
        <div className="loader__topline">
          <ShieldCheck size={18} />
          <span>SECURE MILITARY DATABASE</span>
        </div>
        <div className="loader__screen">
          {bootLines.slice(0, line + 1).map((item) => (
            <motion.p
              key={item}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={item === "ACCESS GRANTED" ? "granted" : ""}
            >
              {">"} {item}
            </motion.p>
          ))}
        </div>
        <div className="loader__bar">
          <span style={{ width: `${percent}%` }} />
        </div>
        <strong>{String(percent).padStart(3, "0")}%</strong>
      </div>
    </motion.div>
  );
}

function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    const move = (event) => {
      gsap.to(dot.current, { x: event.clientX, y: event.clientY, duration: 0.08 });
      gsap.to(ring.current, { x: event.clientX, y: event.clientY, duration: 0.32, ease: "power3.out" });
    };
    const enter = () => document.body.classList.add("cursor-hot");
    const leave = () => document.body.classList.remove("cursor-hot");
    window.addEventListener("pointermove", move);
    const magnetic = [...document.querySelectorAll("a, button, .magnetic")];
    magnetic.forEach((item) => {
      item.addEventListener("pointerenter", enter);
      item.addEventListener("pointerleave", leave);
    });
    return () => {
      window.removeEventListener("pointermove", move);
      magnetic.forEach((item) => {
        item.removeEventListener("pointerenter", enter);
        item.removeEventListener("pointerleave", leave);
      });
    };
  }, []);

  return (
    <>
      <span ref={ring} className="cursor cursor--ring" />
      <span ref={dot} className="cursor cursor--dot" />
    </>
  );
}

function Background() {
  return (
    <div className="background" aria-hidden="true">
      <div className="grid-plane" />
      <div className="scanlines" />
      <div className="noise" />
      <div className="fog fog--one" />
      <div className="fog fog--two" />
      <div className="radar radar--one" />
      <div className="radar radar--two" />
      {Array.from({ length: 34 }).map((_, index) => (
        <span
          className="particle"
          key={index}
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 19) % 100}%`,
            animationDelay: `${index * 0.23}s`,
            animationDuration: `${5 + (index % 7)}s`,
          }}
        />
      ))}
    </div>
  );
}

function ClassifiedIntro() {
  const target = useRef(null);
  const { scrollYProgress } = useScroll({ target, offset: ["start start", "end start"] });
  const folderRotate = useTransform(scrollYProgress, [0, 0.45], [0, -15]);
  const cardY = useTransform(scrollYProgress, [0, 0.14, 0.72], [130, 130, -220]);
  const cardScale = useTransform(scrollYProgress, [0, 0.14, 0.9], [0.52, 0.52, 1.75]);
  const cardRotate = useTransform(scrollYProgress, [0.14, 0.7], [-9, 0]);
  const cardOpacity = useTransform(scrollYProgress, [0, 0.1, 0.18], [0, 0, 1]);
  const folderOpacity = useTransform(scrollYProgress, [0.72, 0.98], [1, 0]);

  return (
    <section ref={target} className="intro-section" aria-label="Classified identity file opening">
      <div className="intro-sticky">
        <motion.div className="folder-wrap" style={{ opacity: folderOpacity }}>
          <div className="folder-back">
            <span className="screw screw--one" />
            <span className="screw screw--two" />
            <span className="folder-tab">SP</span>
            <p>IDENTITY FILE</p>
          </div>
          <motion.div className="folder-lid" style={{ rotateX: folderRotate }}>
            <span>CONFIDENTIAL</span>
          </motion.div>
        </motion.div>
        <motion.div
          className="id-card magnetic"
          style={{ y: cardY, scale: cardScale, rotateZ: cardRotate, opacity: cardOpacity }}
        >
          <div className="id-card__header">
            <RadioTower size={15} />
            <span>SP_2004 / IDENTITY VERIFIED</span>
          </div>
          <div className="id-card__body">
            <div className="micro-portrait">
              <img src={profileImage} alt="Sujal Parmar" />
            </div>
            <div>
              <b>SUJAL PARMAR</b>
              <small>FULL STACK DEVELOPER</small>
            </div>
          </div>
          <div className="id-card__matrix" />
        </motion.div>
      </div>
    </section>
  );
}

function HoloPortrait() {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    const move = (event) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(node, { rotateY: x * 10, rotateX: -y * 10, duration: 0.45, ease: "power2.out" });
    };
    const reset = () => gsap.to(node, { rotateY: 0, rotateX: 0, duration: 0.6 });
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    return () => {
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div ref={ref} className="portrait-frame magnetic">
      <span className="corner corner--tl" />
      <span className="corner corner--tr" />
      <span className="corner corner--bl" />
      <span className="corner corner--br" />
      <div className="scanner" />
      <div className="portrait-figure">
        <img src={profileImage} alt="Sujal Parmar" />
        <span className="portrait-glass" />
      </div>
      <div className="barcode" aria-label="Identity barcode">
        {Array.from({ length: 24 }).map((_, index) => (
          <i key={index} style={{ height: `${18 + (index % 5) * 7}px` }} />
        ))}
      </div>
    </div>
  );
}

function AboutSection() {
  return (
    <section className="section about-section" id="about">
      <div className="section-label">FILE 001 / IDENTITY PANEL</div>
      <div className="about-grid">
        <HoloPortrait />
        <motion.div
          className="identity-panel"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <p className="eyebrow">ACCESS LEVEL: CREATOR</p>
          <h1>Sujal Parmar</h1>
          <h2>Computer Engineering Student / Full Stack Developer / Motion Artist</h2>
          <p className="about-copy">
            Hi, I'm Sujal Parmar. Computer Engineering Diploma Student. Full Stack Developer. Video
            Editor & Motion Graphics Artist. Passionate about building futuristic web experiences,
            cinematic interfaces and high-performance applications. I enjoy creating websites that
            feel like products instead of pages.
          </p>
          <div className="database-grid">
            {info.map(([label, value]) => (
              <div key={label} className="database-field">
                <span>{label}</span>
                <strong className={value === "ONLINE" ? "online" : ""}>{value}</strong>
              </div>
            ))}
          </div>
          <div className="skills-grid">
            {skills.map(([label, Icon]) => (
              <button className="skill magnetic" key={label} type="button" aria-label={label}>
                <Icon />
                <span>{label}</span>
              </button>
            ))}
          </div>
          <div className="socials">
            <a href="https://github.com/" aria-label="GitHub">
              <Github />
            </a>
            <a href="https://linkedin.com/" aria-label="LinkedIn">
              <Linkedin />
            </a>
            <a href="https://instagram.com/" aria-label="Instagram">
              <Instagram />
            </a>
            <a href="mailto:sujal@example.com" aria-label="Email">
              <Mail />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section className="section" id="projects">
      <div className="section-label">FILE 002 / CLASSIFIED CASES</div>
      <div className="project-stack">
        {projects.map((project, index) => (
          <motion.article
            className="case-file magnetic"
            key={project.id}
            initial={{ opacity: 0, x: index % 2 ? 80 : -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: index * 0.08 }}
          >
            <div className="case-file__lid">
              <span>{project.id}</span>
              <b>{project.title}</b>
            </div>
            <div className="case-file__inside">
              <div className="preview-grid" />
              <div>
                <p>{project.stack}</p>
                <strong>{project.status}</strong>
                <div className="progress">
                  <span style={{ width: project.progress }} />
                </div>
                <div className="case-actions">
                  <a href="#contact">Preview</a>
                  <a href="https://github.com/">GitHub</a>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function TimelineSection() {
  return (
    <section className="section timeline-section">
      <div className="section-label">FILE 003 / MISSION LOG</div>
      <div className="timeline">
        {missions.map(([title, body], index) => (
          <motion.div
            className="mission"
            key={title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ delay: index * 0.08 }}
          >
            <span>{title}</span>
            <strong>{body}</strong>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="section services-section">
      <div className="section-label">FILE 004 / SERVICE HOLOGRAMS</div>
      <div className="service-grid">
        {services.map(([title, text], index) => (
          <motion.article
            className="service-card magnetic"
            key={title}
            initial={{ opacity: 0, scale: 0.88 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ delay: index * 0.07 }}
          >
            <Zap />
            <h3>{title}</h3>
            <p>{text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function ContactSection() {
  const [sent, setSent] = useState(false);
  const command = useMemo(() => "compose --target=sujal.parmar --channel=secure", []);

  return (
    <section className="section contact-section" id="contact">
      <div className="section-label">FILE 005 / TRANSMISSION TERMINAL</div>
      <form
        className="terminal-panel"
        onSubmit={(event) => {
          event.preventDefault();
          setSent(true);
        }}
      >
        <div className="terminal-panel__bar">
          <Terminal size={18} />
          <span>SP_SECURE_TERMINAL</span>
        </div>
        <p className="terminal-type">{command}</p>
        <label htmlFor="message">Message Packet</label>
        <textarea id="message" name="message" placeholder="Write your transmission..." rows="5" />
        <button className="magnetic" type="submit">
          <Send size={17} />
          <span>Transmit</span>
        </button>
        <AnimatePresence>
          {sent && (
            <motion.strong
              className="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              Transmission Successful
            </motion.strong>
          )}
        </AnimatePresence>
      </form>
    </section>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true });
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".section").forEach((section) => {
        gsap.fromTo(
          section,
          { filter: "brightness(.65)", y: 60 },
          {
            filter: "brightness(1)",
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              end: "top 35%",
              scrub: true,
            },
          },
        );
      });
    });
    return () => ctx.revert();
  }, [loading]);

  return (
    <>
      <Background />
      <Cursor />
      <AnimatePresence>{loading && <BootLoader onDone={() => setLoading(false)} />}</AnimatePresence>
      <main className={loading ? "app app--locked" : "app"}>
        <ClassifiedIntro />
        <AboutSection />
        <ProjectsSection />
        <TimelineSection />
        <ServicesSection />
        <ContactSection />
      </main>
    </>
  );
}
