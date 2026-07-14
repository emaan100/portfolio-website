"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { X, Globe, CheckCircle } from "lucide-react";
import { Github, Figma } from "@/components/BrandIcons";
import { Project } from "@/data/projects";
import styles from "./ProjectModal.module.css";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={`glass-card ${styles.modal}`} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close Modal">
          <X size={20} />
        </button>

        <div className={styles.container}>
          {/* Left Column - Media */}
          <div className={styles.mediaSide}>
            <div className={styles.imageWrapper}>
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className={styles.image}
                priority
              />
            </div>
            {project.figmaLink && (
              <div className={styles.prototypeHint}>
                <Figma size={16} />
                <span>Interactive prototype preview available below.</span>
              </div>
            )}
          </div>

          {/* Right Column - Text Details */}
          <div className={styles.detailsSide}>
            <span className={styles.category}>
              {project.category === "ui-ux" ? "UI/UX Design Showcase" : "Code Development Showcase"}
            </span>
            <h2 className={styles.title}>{project.title}</h2>

            <div className={styles.tags}>
              {project.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>About the Project</h3>
              <p className={styles.text}>{project.longDescription}</p>
            </div>

            {/* Proof Section */}
            <div className={styles.proofContainer}>
              <div className={styles.proofHeader}>
                <CheckCircle size={18} className={styles.checkIcon} />
                <h3 className={styles.proofTitle}>Proof of Work & Design Validation</h3>
              </div>
              <p className={styles.proofText}>{project.proofDetails}</p>
            </div>

            {/* CTA Links */}
            <div className={styles.ctaGroup}>
              {project.figmaLink && (
                <a
                  href={project.figmaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.ctaBtn} ${styles.figmaBtn}`}
                >
                  <Figma size={18} />
                  <span>Open Figma Prototype</span>
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.ctaBtn} ${styles.githubBtn}`}
                >
                  <Github size={18} />
                  <span>View GitHub Code</span>
                </a>
              )}
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.ctaBtn} ${styles.liveBtn}`}
                >
                  <Globe size={18} />
                  <span>Visit Live Website</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
