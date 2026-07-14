"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      // Background shift on scroll
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Active section calculation
      const sections = ["home", "about", "skills", "designs", "code", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <a href="#home" className={styles.logo} onClick={(e) => handleNavClick(e, "home")}>
          EA<span className={styles.dot}>.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          <ul className={styles.navList}>
            {["home", "about", "skills", "designs", "code", "contact"].map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  className={`${styles.navLink} ${activeSection === section ? styles.active : ""}`}
                  onClick={(e) => handleNavClick(e, section)}
                >
                  {section === "designs" ? "Designs" : section === "code" ? "Code" : section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* CTA Buttons */}
        <div className={styles.ctaWrapper} style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <a
            href="/Emaan_Abbasi_CV.pdf"
            download
            className={styles.hireBtn}
            style={{ background: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)", borderColor: "transparent", color: "#fff" }}
          >
            Download CV
          </a>
          <a
            href="https://www.linkedin.com/in/emaan-abbasi-820971288/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.hireBtn}
          >
            LinkedIn <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button className={styles.mobileToggle} onClick={toggleMenu} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${isOpen ? styles.drawerOpen : ""}`}>
        <nav className={styles.mobileNav}>
          <ul className={styles.mobileList}>
            {["home", "about", "skills", "designs", "code", "contact"].map((section) => (
              <li key={section}>
                <a
                  href={`#${section}`}
                  className={`${styles.mobileLink} ${activeSection === section ? styles.active : ""}`}
                  onClick={(e) => handleNavClick(e, section)}
                >
                  {section === "designs" ? "Designs" : section === "code" ? "Code" : section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
            <li style={{ marginTop: "24px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <a
                href="/Emaan_Abbasi_CV.pdf"
                download
                className={styles.mobileCta}
                style={{ background: "linear-gradient(135deg, var(--primary), var(--secondary))" }}
              >
                Download CV
              </a>
              <a
                href="https://www.linkedin.com/in/emaan-abbasi-820971288/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mobileCta}
                style={{ background: "rgba(255, 255, 255, 0.05)", border: "1px solid rgba(255, 255, 255, 0.1)" }}
              >
                LinkedIn Profile <ArrowUpRight size={16} />
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
