import React, { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import Modal from "../components/Modal";
import withAnimation from "../hoc/withAnimation";
import styles from "./Projects.module.css";

function Projects() {
  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  // Project data array
  const projects = [
    {
      id: 1,
      title: "E-Commerce Store",
      description: "Full-featured online store with cart and checkout.",
      fullDescription:
        "A complete e-commerce solution with product catalog, shopping cart, user authentication, payment integration, and order management. Built with React for the frontend and Node.js for the backend.",
      category: "Web",
      tech: ["React", "Node.js", "MongoDB"],
      emoji: "🛒",
      color: "linear-gradient(135deg, #667eea, #764ba2)",
    },
    {
      id: 2,
      title: "Weather App",
      description: "Real-time weather data with beautiful UI.",
      fullDescription:
        "A weather application that provides real-time weather information, 7-day forecasts, and location-based weather data. Features beautiful animations and responsive design.",
      category: "Web",
      tech: ["React", "API", "CSS3"],
      emoji: "🌤️",
      color: "linear-gradient(135deg, #f093fb, #f5576c)",
    },
    {
      id: 3,
      title: "Fitness Tracker",
      description: "Track workouts and health metrics on mobile.",
      fullDescription:
        "A mobile-first fitness tracking application that allows users to log workouts, track calories, monitor progress with charts, and set fitness goals.",
      category: "Mobile",
      tech: ["React Native", "Firebase"],
      emoji: "💪",
      color: "linear-gradient(135deg, #4facfe, #00f2fe)",
    },
    {
      id: 4,
      title: "Portfolio Website",
      description: "Modern portfolio with dark/light themes.",
      fullDescription:
        "A personal portfolio dashboard built with React featuring dark/light theme toggle, responsive design, CSS modules, React Router for navigation, and smooth animations.",
      category: "Design",
      tech: ["React", "CSS Modules", "Router"],
      emoji: "🎨",
      color: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
    },
    {
      id: 5,
      title: "Chat Application",
      description: "Real-time messaging with rooms and notifications.",
      fullDescription:
        "A real-time chat application with support for multiple chat rooms, direct messaging, file sharing, and push notifications. Uses WebSocket for instant communication.",
      category: "Web",
      tech: ["React", "Socket.io", "Express"],
      emoji: "💬",
      color: "linear-gradient(135deg, #ffecd2, #fcb69f)",
    },
    {
      id: 6,
      title: "UI Design System",
      description: "Reusable component library for React projects.",
      fullDescription:
        "A comprehensive UI design system with reusable React components, consistent styling, accessibility features, and detailed documentation for rapid development.",
      category: "Design",
      tech: ["React", "Storybook", "Sass"],
      emoji: "🎯",
      color: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    },
  ];

  // Filter categories
  const categories = ["All", "Web", "Mobile", "Design"];

  // Filter and search logic
  const filteredProjects = projects.filter((project) => {
    const matchesFilter = filter === "All" || project.category === filter;
    const matchesSearch = project.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className={styles.projects}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>My Projects</h1>

        {/* Search Bar */}
        <div className={styles.searchBar}>
          <input
            type="text"
            placeholder="🔍 Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        {/* Filter Buttons */}
        <div className={styles.filters}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${filter === cat ? styles.activeFilter : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Grid - Conditional Rendering */}
        {filteredProjects.length === 0 ? (
          <p className={styles.noResults}>No projects found 😅</p>
        ) : (
          <div className={styles.grid}>
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onView={setSelectedProject}
              />
            ))}
          </div>
        )}

        {/* Modal - React Portal (Conditional Rendering) */}
        {selectedProject && (
          <Modal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </div>
    </div>
  );
}

export default withAnimation(Projects);
