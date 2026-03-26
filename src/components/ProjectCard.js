import React from "react";
import styles from "./ProjectCard.module.css";

function ProjectCard(props) {
  return (
    <div
      className={styles.card}
      style={{ animationDelay: `${props.index * 0.1}s` }}
    >
      <div
        className={styles.imageBox}
        style={{ background: props.project.color }}
      >
        <span className={styles.emoji}>{props.project.emoji}</span>
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{props.project.title}</h3>
        <p className={styles.description}>{props.project.description}</p>
        <div className={styles.tags}>
          {props.project.tech.map((tech, i) => (
            <span key={i} className={styles.tag}>
              {tech}
            </span>
          ))}
        </div>
        <button
          className={styles.viewBtn}
          onClick={() => props.onView(props.project)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;
