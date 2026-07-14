"use client";

import React, { useState, useEffect } from "react";
import { 
  Mail, 
  FileText, 
  ExternalLink, 
  Code, 
  PenTool, 
  Cpu, 
  GraduationCap, 
  Briefcase, 
  Award,
  ArrowRight,
  ChevronRight
} from "lucide-react";
import { Github, Linkedin, Figma } from "@/components/BrandIcons";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import ContactForm from "@/components/ContactForm";
import { projectsData, Project } from "@/data/projects";
import ScrollReveal from "@/components/ScrollReveal";
import styles from "./page.module.css";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Hero Text Cycling
  const roles = ["Software Developer", "UI/UX Designer", "Product Builder"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const uiuxProjects = projectsData.filter((p) => p.category === "ui-ux");
  const codeProjects = projectsData.filter((p) => p.category === "development");

  return (
    <>
      <Navbar />

      <main className={styles.mainContainer}>
        {/* ================= HERO SECTION ================= */}
        <section id="home" className={styles.heroSection}>
          <div className={styles.heroContent}>
            <div className={styles.universityBadge}>
              <GraduationCap size={16} />
              <span>Air University Graduate</span>
            </div>
            
            <h1 className={styles.heroTitle}>
              Hi, I&apos;m <span className="gradient-text">Emaan Abbasi</span>
            </h1>
            
            <div className={styles.roleContainer}>
              <span className={styles.roleStatic}>I am a </span>
              <span className={`gradient-accent ${styles.roleDynamic}`}>
                {roles[currentRoleIndex]}
              </span>
            </div>
            
            <p className={styles.heroDescription}>
              Designing visual frameworks and writing clean, scalable code. 
              Bridging the gap between design theory and software architecture.
            </p>

            <div className={styles.heroCtas}>
              <a href="#projects" className="btn btn-primary">
                Explore Work <ArrowRight size={16} />
              </a>
              <a href="/Emaan_Abbasi_CV.pdf" download className="btn btn-secondary">
                <FileText size={16} /> Download CV
              </a>
              <a href="#contact" className="btn btn-secondary">
                Get in Touch
              </a>
            </div>

            <div className={styles.heroSocials}>
              <a href="https://github.com/emaan100" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/emaan-abbasi-820971288/" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://www.figma.com/design/UQVMcBwVXlStCNPI1RFvEH/UniGo?node-id=0-1&p=f&t=QfxVdxwDMgx1wPDH-0" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Figma">
                <Figma size={20} />
              </a>
            </div>

            <div className={styles.scrollIndicator}>
              <div className={styles.mouse}>
                <div className={styles.wheel}></div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= ABOUT SECTION ================= */}
        <ScrollReveal>
          <section id="about" className={styles.aboutSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Introduction</span>
              <h2 className={styles.sectionTitle}>About Me</h2>
            </div>

            <div className={styles.aboutGrid}>
              <div className={styles.aboutTextCol}>
                <p className={styles.aboutParagraph}>
                  I am a passionate **Software Developer** and **UI/UX Designer** dedicated to creating high-fidelity, user-centered digital applications. As a graduate of **Air University**, my academic background is paired with structured, interactive problem-solving competencies.
                </p>
                <p className={styles.aboutParagraph}>
                  My design philosophy focuses on clear layouts, visual logic, and accessibility, which I bridge directly into implementation using frameworks like **Next.js** and **React**. By developing my UI/UX designs into production-ready code, I maintain absolute design integrity.
                </p>
                
                <div className={styles.statsGrid}>
                  <div className={`glass-card ${styles.statCard}`}>
                    <h3>4+</h3>
                    <p>Design Prototypes</p>
                  </div>
                  <div className={`glass-card ${styles.statCard}`}>
                    <h3>100%</h3>
                    <p>Code & Wireframe Integrity</p>
                  </div>
                </div>
              </div>

            </div>
          </section>
        </ScrollReveal>

        {/* ================= SERVICES SECTION ================= */}
        <ScrollReveal>
          <section id="services" className={styles.servicesSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Services Offered</span>
              <h2 className={styles.sectionTitle}>What I Do</h2>
            </div>

            <div className={styles.servicesGrid}>
              <div className={`glass-card ${styles.serviceCard}`}>
                <div className={styles.serviceIconContainer}>
                  <PenTool size={24} />
                </div>
                <h3 className={styles.serviceCardTitle}>Web Design & UI/UX</h3>
                <p className={styles.serviceCardDesc}>
                  Creating clean, responsive visual frameworks, wireframes, and high-fidelity layouts in Figma that deliver engaging user experiences.
                </p>
              </div>

              <div className={`glass-card ${styles.serviceCard}`}>
                <div className={styles.serviceIconContainer}>
                  <Code size={24} />
                </div>
                <h3 className={styles.serviceCardTitle}>Web Development</h3>
                <p className={styles.serviceCardDesc}>
                  Developing high-performance, responsive web applications using React, Next.js, TypeScript, and modern styling solutions.
                </p>
              </div>

              <div className={`glass-card ${styles.serviceCard}`}>
                <div className={styles.serviceIconContainer}>
                  <ExternalLink size={24} />
                </div>
                <h3 className={styles.serviceCardTitle}>App Design & Prototyping</h3>
                <p className={styles.serviceCardDesc}>
                  Designing interactive mobile application structures, dashboard interfaces, and interactive prototypes built in Figma.
                </p>
              </div>

              <div className={`glass-card ${styles.serviceCard}`}>
                <div className={styles.serviceIconContainer}>
                  <Briefcase size={24} />
                </div>
                <h3 className={styles.serviceCardTitle}>App Development</h3>
                <p className={styles.serviceCardDesc}>
                  Formulating modular application flows, integrating serverless APIs, and translating mockups into scalable code templates.
                </p>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* ================= SKILLS SECTION ================= */}
        <ScrollReveal>
          <section id="skills" className={styles.skillsSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Proficiencies</span>
              <h2 className={styles.sectionTitle}>Core Skills</h2>
            </div>

            <div className={styles.skillsGrid}>
              {/* Technical Coding */}
              <div className={`glass-card ${styles.skillGroup}`}>
                <div className={styles.skillGroupHeader}>
                  <Code className={styles.skillGroupIcon} size={22} />
                  <h3>Software Development</h3>
                </div>
                <div className={styles.skillList}>
                  {["HTML5 / CSS3", "JavaScript (ES6+)", "TypeScript", "React", "Next.js", "REST APIs", "SQL / Databases"].map((skill) => (
                    <span key={skill} className={styles.skillItem}>{skill}</span>
                  ))}
                </div>
              </div>

              {/* Design Skills */}
              <div className={`glass-card ${styles.skillGroup}`}>
                <div className={styles.skillGroupHeader}>
                  <PenTool className={styles.skillGroupIcon} size={22} />
                  <h3>UI/UX Design</h3>
                </div>
                <div className={styles.skillList}>
                  {["Figma", "User Research", "Wireframing", "High-fidelity Prototypes", "Design Systems", "Typography", "Micro-interactions"].map((skill) => (
                    <span key={skill} className={styles.skillItem}>{skill}</span>
                  ))}
                </div>
              </div>

              {/* General Tools */}
              <div className={`glass-card ${styles.skillGroup}`}>
                <div className={styles.skillGroupHeader}>
                  <Cpu className={styles.skillGroupIcon} size={22} />
                  <h3>Tools & Methods</h3>
                </div>
                <div className={styles.skillList}>
                  {["Git / GitHub", "Netlify", "Vercel", "Agile Workflow", "User Testing", "Responsive Frameworks", "SEO Best Practices"].map((skill) => (
                    <span key={skill} className={styles.skillItem}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* ================= UI/UX DESIGN SECTION ================= */}
        <ScrollReveal>
          <section id="designs" className={styles.projectsSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Visual Frameworks</span>
              <h2 className={styles.sectionTitle}>UI/UX Design Prototypes</h2>
            </div>

            {/* Project Grid */}
            <div className={styles.projectsGrid}>
              {uiuxProjects.map((project) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  onOpen={setSelectedProject} 
                />
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* ================= CODE / GITHUB PROJECTS SECTION ================= */}
        <ScrollReveal>
          <section id="code" className={styles.projectsSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Technical Implementations</span>
              <h2 className={styles.sectionTitle}>Development & GitHub Projects</h2>
            </div>

            {/* Project Grid */}
            <div className={styles.projectsGrid}>
              {codeProjects.map((project) => (
                <ProjectCard 
                  key={project.id} 
                  project={project} 
                  onOpen={setSelectedProject} 
                />
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* ================= CONTACT SECTION ================= */}
        <ScrollReveal>
          <section id="contact" className={styles.contactSection}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>Get In Touch</span>
              <h2 className={styles.sectionTitle}>Contact Me</h2>
            </div>

            <div className={styles.contactGrid}>
              <div className={styles.contactInfoCol}>
                <h3 className={styles.contactTitle}>Let&apos;s Build Something Together</h3>
                <p className={styles.contactDesc}>
                  I am open to software development opportunities, freelance UI/UX design tasks, and full-stack projects. Let&apos;s discuss how we can work together.
                </p>

                <div className={styles.infoList}>
                  <a href="mailto:emaanabbasi@example.com" className={styles.infoLink}>
                    <Mail size={18} />
                    <span>emaanabbasi@example.com</span>
                  </a>
                  <div className={styles.infoItem}>
                    <GraduationCap size={18} />
                    <span>Air University, Islamabad</span>
                  </div>
                </div>

                <div className={styles.socialChannels}>
                  <h4>Professional Networks</h4>
                  <div className={styles.channelsGrid}>
                    <a href="https://github.com/emaan100" target="_blank" rel="noopener noreferrer" className={`glass-card ${styles.channelCard}`}>
                      <Github size={20} />
                      <div>
                        <h5>GitHub</h5>
                        <span>@emaan100</span>
                      </div>
                      <ChevronRight size={14} />
                    </a>

                    <a href="https://www.linkedin.com/in/emaan-abbasi-820971288/" target="_blank" rel="noopener noreferrer" className={`glass-card ${styles.channelCard}`}>
                      <Linkedin size={20} />
                      <div>
                        <h5>LinkedIn</h5>
                        <span>Connect Profile</span>
                      </div>
                      <ChevronRight size={14} />
                    </a>

                    <a href="https://www.figma.com/design/UQVMcBwVXlStCNPI1RFvEH/UniGo" target="_blank" rel="noopener noreferrer" className={`glass-card ${styles.channelCard}`}>
                      <Figma size={20} />
                      <div>
                        <h5>Figma</h5>
                        <span>View Prototypes</span>
                      </div>
                      <ChevronRight size={14} />
                    </a>
                  </div>
                </div>
              </div>

              <div className={styles.contactFormCol}>
                <ContactForm />
              </div>
            </div>
          </section>
        </ScrollReveal>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <p>© 2026 Emaan Abbasi. All rights reserved.</p>
          <div className={styles.footerLinks}>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>

      {/* Project Details Modal */}
      <ProjectModal 
        project={selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </>
  );
}
