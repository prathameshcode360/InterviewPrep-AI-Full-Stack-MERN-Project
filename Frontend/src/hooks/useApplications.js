import { useState, useEffect } from "react";
import { applicationService } from "../services/application.service";

export const useApplications = (filters = {}) => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadApplications = async (params = {}) => {
    try {
      setLoading(true);
      setError(null);
      const data = await applicationService.getApplications({
        ...filters,
        ...params,
      });
      setApplications(data);
    } catch (err) {
      setError(err.message || "Failed to load applications");
    } finally {
      setLoading(false);
    }
  };

  const createApplication = async (data) => {
    try {
      setLoading(true);
      const application = await applicationService.createApplication(data);
      await loadApplications();
      return application;
    } catch (err) {
      setError(err.message || "Failed to create application");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateApplication = async (id, data) => {
    try {
      setLoading(true);
      const application = await applicationService.updateApplication(id, data);
      await loadApplications();
      return application;
    } catch (err) {
      setError(err.message || "Failed to update application");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const deleteApplication = async (id) => {
    try {
      setLoading(true);
      await applicationService.deleteApplication(id);
      await loadApplications();
    } catch (err) {
      setError(err.message || "Failed to delete application");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApplications();
  }, []);

  return {
    applications,
    loading,
    error,
    loadApplications,
    createApplication,
    updateApplication,
    deleteApplication,
  };
};
