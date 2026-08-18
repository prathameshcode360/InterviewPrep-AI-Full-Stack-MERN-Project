import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import Select from "../../components/common/Select/Select";
import Card from "../../components/common/Card/Card";
import styles from "./Profile.module.css";

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    targetRole: user?.targetRole || "Software Engineer",
    experienceLevel: user?.experienceLevel || "Fresher",
    preparationGoal: user?.preparationGoal || "Crack technical interviews",
  });

  const roles = [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "React Developer",
    "Node.js Developer",
    "Software Engineer",
  ];

  const experienceLevels = ["Fresher", "1-2 Years", "3-5 Years", "5+ Years"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      await updateProfile(formData);
      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(err.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.profile}>
      <div className={styles.header}>
        <h1>Profile</h1>
        <p>Manage your profile settings</p>
      </div>

      <Card className={styles.profileCard}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="Full Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
          />

          <Input
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            disabled
            required
          />
          <p className={styles.hint}>Email cannot be changed</p>

          <Select
            label="Target Role"
            name="targetRole"
            value={formData.targetRole}
            onChange={handleChange}
            options={roles}
            required
          />

          <Select
            label="Experience Level"
            name="experienceLevel"
            value={formData.experienceLevel}
            onChange={handleChange}
            options={experienceLevels}
            required
          />

          <div className={styles.textareaGroup}>
            <label htmlFor="preparationGoal" className={styles.label}>
              Preparation Goal
            </label>
            <textarea
              id="preparationGoal"
              name="preparationGoal"
              className={styles.textarea}
              value={formData.preparationGoal}
              onChange={handleChange}
              placeholder="What's your interview preparation goal?"
              rows={3}
            />
          </div>

          {error && <div className={styles.error}>{error}</div>}
          {success && <div className={styles.success}>{success}</div>}

          <div className={styles.actions}>
            <Button
              type="submit"
              variant="primary"
              size="large"
              loading={loading}>
              Update Profile
            </Button>
          </div>
        </form>
      </Card>

      <Card className={styles.statsCard}>
        <h3>Account Statistics</h3>
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statValue}>{user?.email}</span>
            <span className={styles.statLabel}>Email</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {user?.targetRole || "Not set"}
            </span>
            <span className={styles.statLabel}>Target Role</span>
          </div>
          <div className={styles.stat}>
            <span className={styles.statValue}>
              {user?.experienceLevel || "Not set"}
            </span>
            <span className={styles.statLabel}>Experience</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Profile;
