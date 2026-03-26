import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import withAnimation from "../hoc/withAnimation";
import styles from "./Home.module.css";

function Home() {
  // eslint-disable-next-lineconst { darkMode } = useContext(ThemeContext);

  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.greeting}>👋 Hello, I'm</p>
          <h1 className={styles.name}>Alex Johnson</h1>
          <h2 className={styles.title}>Full Stack Developer</h2>
          <p className={styles.intro}>
            I build modern, responsive web applications using React, JavaScript,
            and cutting-edge technologies. Passionate about creating beautiful
            user experiences.
          </p>
          <div className={styles.ctaButtons}>
            <Link to="/projects" className={styles.primaryBtn}>
              View Projects 🚀
            </Link>
            <a
              href="/resume.pdf"
              download="Alex_Johnson_Resume.pdf"
              className={styles.secondaryBtn}
            >
              Download Resume 📄
            </a>
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <h3>50+</h3>
              <p>Projects</p>
            </div>
            <div className={styles.stat}>
              <h3>3+</h3>
              <p>Years Exp</p>
            </div>
            <div className={styles.stat}>
              <h3>30+</h3>
              <p>Clients</p>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.codeBlock}>
            <div className={styles.codeHeader}>
              <span
                className={styles.dot}
                style={{ background: "#ff5f56" }}
              ></span>
              <span
                className={styles.dot}
                style={{ background: "#ffbd2e" }}
              ></span>
              <span
                className={styles.dot}
                style={{ background: "#27ca40" }}
              ></span>
            </div>
            <pre className={styles.code}>
              {`const developer = {
  name: "Alex Johnson",
  role: "Full Stack Dev",
  skills: [
    "React", "JavaScript",
    "Node.js", "Python"
  ],
  passion: "Building 
    amazing apps! 🚀"
};`}
            </pre>
          </div>
        </div>
      </section>
    </div>
  );
}

// Wrapping with HOC for animation
export default withAnimation(Home);
