import { useState, useRef, useEffect } from "react";
import { useAuth } from "../../../context/AuthContext";
import styles from "./Topbar.module.css";

const Topbar = () => {
  const { user, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <h2 className={styles.title}>
          Welcome back, {user?.name?.split(" ")[0] || "User"}! 👋
        </h2>
      </div>
      <div className={styles.right}>
        <div className={styles.profile} ref={dropdownRef}>
          <button
            className={styles.profileBtn}
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <div className={styles.avatar}>
              {user?.name?.[0]?.toUpperCase() || "U"}
            </div>
          </button>
          {isDropdownOpen && (
            <div className={styles.dropdown}>
              <div className={styles.dropdownHeader}>
                <div className={styles.dropdownAvatar}>
                  {user?.name?.[0]?.toUpperCase() || "U"}
                </div>
                <div>
                  <p className={styles.dropdownName}>{user?.name}</p>
                  <p className={styles.dropdownEmail}>{user?.email}</p>
                </div>
              </div>
              <button onClick={logout} className={styles.dropdownItem}>
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
