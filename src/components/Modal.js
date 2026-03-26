import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import styles from "./Modal.module.css";

function Modal(props) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  // React Portal - renders into #modal-root div in index.html
  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={props.onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeBtn} onClick={props.onClose}>
          ✕
        </button>
        <div
          className={styles.imageBox}
          style={{ background: props.project.color }}
        >
          <span className={styles.emoji}>{props.project.emoji}</span>
        </div>
        <div className={styles.content}>
          <h2>{props.project.title}</h2>
          <p className={styles.category}>{props.project.category}</p>
          <p className={styles.description}>{props.project.fullDescription}</p>
          <div className={styles.tags}>
            {props.project.tech.map((tech, i) => (
              <span key={i} className={styles.tag}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>,
    document.getElementById("modal-root"),
  );
}

export default Modal;
