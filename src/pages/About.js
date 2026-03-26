import React from "react";
import withAnimation from "../hoc/withAnimation";
import styles from "./About.module.css";

function About() {
  const skills = [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "HTML/CSS", level: 95 },
    { name: "Node.js", level: 75 },
    { name: "Python", level: 70 },
    { name: "Git", level: 80 },
  ];

  const education = [
    {
      year: "2020 - 2024",
      title: "B.Tech in Computer Science",
      place: "National Institute of Technology",
      description: "Specialized in web development and software engineering.",
    },
    {
      year: "2018 - 2020",
      title: "Higher Secondary (12th)",
      place: "City Senior Secondary School",
      description: "Science stream with Computer Science.",
    },
  ];

  const experience = [
    {
      year: "2024 - Present",
      title: "Full Stack Developer",
      place: "Tech Solutions Inc.",
      description:
        "Building modern web applications using React, Node.js, and cloud technologies.",
    },
    {
      year: "2023 - 2024",
      title: "Frontend Developer Intern",
      place: "StartupHub",
      description:
        "Developed responsive UI components and integrated REST APIs.",
    },
  ];

  return (
    <div className={styles.about}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>About Me</h1>

        {/* Bio Section */}
        <section className={styles.bioSection}>
          <div className={styles.bioImage}>
            <div className={styles.avatar}>👨‍💻</div>
          </div>
          <div className={styles.bioContent}>
            <h2>Hi, I'm Alex Johnson!</h2>
            <p>
              I'm a passionate Full Stack Developer with 3+ years of experience
              building modern web applications. I love turning complex problems
              into simple, beautiful, and intuitive solutions.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies,
              contributing to open-source projects, or enjoying a good cup of
              coffee ☕
            </p>
          </div>
        </section>

        {/* Skills Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🛠️ Skills</h2>
          <div className={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <div key={index} className={styles.skillItem}>
                <div className={styles.skillHeader}>
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className={styles.skillBar}>
                  <div
                    className={styles.skillFill}
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>🎓 Education</h2>
          <div className={styles.timeline}>
            {education.map((item, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <span className={styles.year}>{item.year}</span>
                  <h3>{item.title}</h3>
                  <p className={styles.place}>{item.place}</p>
                  <p className={styles.desc}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>💼 Experience</h2>
          <div className={styles.timeline}>
            {experience.map((item, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineDot}></div>
                <div className={styles.timelineContent}>
                  <span className={styles.year}>{item.year}</span>
                  <h3>{item.title}</h3>
                  <p className={styles.place}>{item.place}</p>
                  <p className={styles.desc}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default withAnimation(About);
