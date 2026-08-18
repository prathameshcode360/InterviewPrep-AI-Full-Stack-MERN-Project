import { NavLink } from "react-router-dom";
import { useState } from "react";
import styles from "./Sidebar.module.css";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { path: "/dashboard", label: "Dashboard", icon: "📊" },
    { path: "/questions", label: "Questions", icon: "📚" },
    { path: "/practice", label: "Practice", icon: "🎯" },
    { path: "/ai-assistant", label: "AI Assistant", icon: "🤖" },
    { path: "/applications", label: "Applications", icon: "💼" },
    { path: "/analytics", label: "Analytics", icon: "📈" },
    { path: "/profile", label: "Profile", icon: "👤" },
  ];

  return (
    <>
      <button className={styles.toggle} onClick={() => setIsOpen(!isOpen)}>
        ☰
      </button>
      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ""}`}>
        <div className={styles.logo}>
          <span>🎯</span>
          <h1>InterviewPrep AI</h1>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.navItem} ${isActive ? styles.active : ""}`
              }
              onClick={() => setIsOpen(false)}>
              <span className={styles.icon}>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className={styles.footer}>
          <p>v1.0.0</p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
