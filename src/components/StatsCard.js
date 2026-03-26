import React, { useState, useEffect } from "react";
import styles from "./StatsCard.module.css";

function StatsCard(props) {
  const [count, setCount] = useState(0);

  // Animated counter using useEffect
  useEffect(() => {
    let start = 0;
    const end = props.number;
    const duration = 1500;
    const increment = end / (duration / 30);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 30);

    return () => clearInterval(timer);
  }, [props.number]);

  return (
    <div className={styles.card}>
      <span className={styles.icon}>{props.icon}</span>
      <h2 className={styles.number}>{count}+</h2>
      <p className={styles.label}>{props.label}</p>
    </div>
  );
}

export default StatsCard;
