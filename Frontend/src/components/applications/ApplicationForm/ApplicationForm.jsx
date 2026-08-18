import { useState, useEffect } from "react";
import Input from "../../common/Input/Input";
import Select from "../../common/Select/Select";
import Button from "../../common/Button/Button";
import { STATUS_LIST } from "../../../constants/status";
import styles from "./ApplicationForm.module.css";

const ApplicationForm = ({
  initialData,
  onSubmit,
  onCancel,
  loading = false,
}) => {
  const [formData, setFormData] = useState({
    company: "",
    position: "",
    jobUrl: "",
    status: "Saved",
    appliedDate: new Date().toISOString().split("T")[0],
    interviewDate: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        company: initialData.company || "",
        position: initialData.position || "",
        jobUrl: initialData.jobUrl || "",
        status: initialData.status || "Saved",
        appliedDate: initialData.appliedDate
          ? new Date(initialData.appliedDate).toISOString().split("T")[0]
          : "",
        interviewDate: initialData.interviewDate
          ? new Date(initialData.interviewDate).toISOString().split("T")[0]
          : "",
        notes: initialData.notes || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.company.trim())
      newErrors.company = "Company name is required";
    if (!formData.position.trim()) newErrors.position = "Position is required";
    if (formData.jobUrl && !formData.jobUrl.match(/^https?:\/\/.+/)) {
      newErrors.jobUrl = "Please enter a valid URL";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Input
        label="Company Name"
        name="company"
        value={formData.company}
        onChange={handleChange}
        placeholder="e.g., Google"
        required
        error={errors.company}
      />

      <Input
        label="Position"
        name="position"
        value={formData.position}
        onChange={handleChange}
        placeholder="e.g., Frontend Developer"
        required
        error={errors.position}
      />

      <Input
        label="Job URL"
        name="jobUrl"
        value={formData.jobUrl}
        onChange={handleChange}
        placeholder="https://example.com/job"
        error={errors.jobUrl}
      />

      <Select
        label="Status"
        name="status"
        value={formData.status}
        onChange={handleChange}
        options={STATUS_LIST}
        required
      />

      <Input
        label="Applied Date"
        name="appliedDate"
        type="date"
        value={formData.appliedDate}
        onChange={handleChange}
        required
      />

      <Input
        label="Interview Date"
        name="interviewDate"
        type="date"
        value={formData.interviewDate}
        onChange={handleChange}
      />

      <div className={styles.textareaGroup}>
        <label htmlFor="notes" className={styles.label}>
          Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          className={styles.textarea}
          value={formData.notes}
          onChange={handleChange}
          placeholder="Add any notes about the application..."
          rows={3}
        />
      </div>

      <div className={styles.actions}>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" loading={loading}>
          {initialData ? "Update" : "Add"} Application
        </Button>
      </div>
    </form>
  );
};

export default ApplicationForm;
