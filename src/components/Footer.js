import React from "react";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.left}>
          <h3>⚡ Portfolio</h3>
          <p>Built with React.js</p>
        </div>
        <div className={styles.center}>
          <p>© 2025 Alex Johnson. All rights reserved.</p>
        </div>
        <div className={styles.right}>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="mailto:alex@email.com">Email</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
