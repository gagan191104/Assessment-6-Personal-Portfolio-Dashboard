import React, { useContext, useState, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";
import StatsCard from "../components/StatsCard";
import withAnimation from "../hoc/withAnimation";
import styles from "./Dashboard.module.css";

function Dashboard() {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const [currentTime, setCurrentTime] = useState(new Date());

  // useEffect - update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const stats = [
    { icon: "🚀", number: 50, label: "Projects Completed" },
    { icon: "💡", number: 15, label: "Skills Learned" },
    { icon: "📅", number: 3, label: "Years Experience" },
    { icon: "☕", number: 999, label: "Cups of Coffee" },
  ];

  const recentActivity = [
    {
      id: 1,
      action: "Completed E-Commerce project",
      time: "2 hours ago",
      icon: "✅",
    },
    {
      id: 2,
      action: "Updated portfolio website",
      time: "5 hours ago",
      icon: "🔄",
    },
    {
      id: 3,
      action: "Learned TypeScript basics",
      time: "1 day ago",
      icon: "📚",
    },
    {
      id: 4,
      action: "Fixed bug in Weather App",
      time: "2 days ago",
      icon: "🐛",
    },
    {
      id: 5,
      action: "Deployed Chat Application",
      time: "3 days ago",
      icon: "🚀",
    },
    {
      id: 6,
      action: "Code review for team project",
      time: "4 days ago",
      icon: "👀",
    },
  ];

  return (
    <div className={styles.dashboard}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.pageTitle}>Dashboard</h1>
            <p className={styles.time}>
              {currentTime.toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              | {currentTime.toLocaleTimeString()}
            </p>
          </div>

          {/* Theme Toggle */}
          <div className={styles.themeToggle}>
            <span>☀️</span>
            <button
              className={`${styles.toggleBtn} ${darkMode ? styles.toggled : ""}`}
              onClick={toggleTheme}
            >
              <div className={styles.toggleCircle}></div>
            </button>
            <span>🌙</span>
          </div>
        </div>

        {/* Stats Cards - map() with reusable component */}
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <StatsCard
              key={index}
              icon={stat.icon}
              number={stat.number}
              label={stat.label}
            />
          ))}
        </div>

        {/* Recent Activity */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>📋 Recent Activity</h2>
          <div className={styles.activityList}>
            {recentActivity.map((activity) => (
              <div key={activity.id} className={styles.activityItem}>
                <span className={styles.activityIcon}>{activity.icon}</span>
                <div className={styles.activityContent}>
                  <p className={styles.activityAction}>{activity.action}</p>
                  <span className={styles.activityTime}>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Info */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>⚡ Quick Info</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoCard}>
              <h3>Current Theme</h3>
              <p>{darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}</p>
            </div>
            <div className={styles.infoCard}>
              <h3>Status</h3>
              <p>🟢 Available for work</p>
            </div>
            <div className={styles.infoCard}>
              <h3>Last Updated</h3>
              <p>📅 Today</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default withAnimation(Dashboard);
