"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Globe } from "lucide-react";
import { Github, Figma } from "@/components/BrandIcons";
import { Project } from "@/data/projects";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
}

export default function ProjectCard({ project, onOpen }: ProjectCardProps) {
  return (
    <div className={`glass-card ${styles.card}`} onClick={() => onOpen(project)}>
      {project.category === "ui-ux" && (
        <a
          href={project.figmaLink}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.imageContainer}
          style={{ display: "block" }}
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.image}
          />
          <div className={styles.categoryBadge}>UI/UX Design</div>
        </a>
      )}

      <div className={styles.content}>
        <div className={styles.tags}>
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && <span className={styles.tagMore}>+{project.tags.length - 3}</span>}
        </div>

        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        <div className={styles.footer}>
          <span className={styles.viewLink}>
            Explore Details <ArrowRight size={16} className={styles.arrow} />
          </span>
          <div className={styles.iconGroup}>
            {project.figmaLink && <Figma size={16} className={styles.icon} />}
            {project.githubLink && <Github size={16} className={styles.icon} />}
            {project.liveLink && <Globe size={16} className={styles.icon} />}
          </div>
        </div>
      </div>
    </div>
  );
}
