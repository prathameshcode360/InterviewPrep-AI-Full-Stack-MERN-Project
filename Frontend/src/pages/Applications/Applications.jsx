import { useState, useEffect } from "react";
import { applicationService } from "../../services/application.service";
import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import Select from "../../components/common/Select/Select";
import Modal from "../../components/common/Modal/Modal";
import Spinner from "../../components/common/Spinner/Spinner";
import ApplicationCard from "../../components/applications/ApplicationCard/ApplicationCard";
import ApplicationForm from "../../components/applications/ApplicationForm/ApplicationForm";
import { STATUS_LIST } from "../../constants/status";
import styles from "./Applications.module.css";

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingApp, setEditingApp] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  useEffect(() => {
    loadApplications();
  }, [statusFilter]);

  const loadApplications = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await applicationService.getApplications({
        status: statusFilter || undefined,
      });
      setApplications(data);
    } catch (err) {
      setError(err.message || "Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
  };

  const filteredApplications = applications.filter(
    (app) =>
      app.company.toLowerCase().includes(search.toLowerCase()) ||
      app.position.toLowerCase().includes(search.toLowerCase()),
  );

  const handleAdd = () => {
    setEditingApp(null);
    setIsModalOpen(true);
  };

  const handleEdit = (application) => {
    setEditingApp(application);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this application?"))
      return;

    try {
      await applicationService.deleteApplication(id);
      await loadApplications();
    } catch (err) {
      setError(err.message || "Failed to delete application");
    }
  };

  const handleSubmit = async (formData) => {
    try {
      setFormLoading(true);
      setError(null);

      if (editingApp) {
        await applicationService.updateApplication(editingApp._id, formData);
      } else {
        await applicationService.createApplication(formData);
      }

      setIsModalOpen(false);
      setEditingApp(null);
      await loadApplications();
    } catch (err) {
      setError(err.message || "Failed to save application");
    } finally {
      setFormLoading(false);
    }
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setEditingApp(null);
  };

  if (loading) {
    return (
      <div className={styles.loading}>
        <Spinner size="large" />
      </div>
    );
  }

  return (
    <div className={styles.applications}>
      <div className={styles.header}>
        <div>
          <h1>Job Applications</h1>
          <p>Track your job applications</p>
        </div>
        <Button variant="primary" onClick={handleAdd}>
          + Add Application
        </Button>
      </div>

      <div className={styles.filters}>
        <Input
          placeholder="Search by company or position..."
          value={search}
          onChange={handleSearch}
          className={styles.searchInput}
        />
        <Select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          options={["All Statuses", ...STATUS_LIST]}
          className={styles.filterSelect}
        />
      </div>

      {error && <div className={styles.error}>{error}</div>}

      <div className={styles.grid}>
        {filteredApplications.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>💼</div>
            <h3>No applications yet</h3>
            <p>Start tracking your job applications to stay organized</p>
            <Button variant="primary" onClick={handleAdd}>
              Add Your First Application
            </Button>
          </div>
        ) : (
          filteredApplications.map((application) => (
            <ApplicationCard
              key={application._id}
              application={application}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={editingApp ? "Edit Application" : "Add Application"}
        size="medium">
        <ApplicationForm
          initialData={editingApp}
          onSubmit={handleSubmit}
          onCancel={handleModalClose}
          loading={formLoading}
        />
      </Modal>
    </div>
  );
};

export default Applications;
