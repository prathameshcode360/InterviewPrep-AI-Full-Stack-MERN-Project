import { formatDate } from "../../../utils/formatDate";
import Card from "../../common/Card/Card";
import Button from "../../common/Button/Button";
import styles from "./ApplicationCard.module.css";

const ApplicationCard = ({ application, onEdit, onDelete }) => {
  const getStatusColor = (status) => {
    const colors = {
      Saved: "#6b7280",
      Applied: "#3b82f6",
      "Online Assessment": "#8b5cf6",
      Interview: "#f59e0b",
      Offer: "#22c55e",
      Rejected: "#ef4444",
    };
    return colors[status] || "#6b7280";
  };

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div>
          <h3 className={styles.company}>{application.company}</h3>
          <p className={styles.position}>{application.position}</p>
        </div>
        <div className={styles.actions}>
          <Button
            variant="secondary"
            size="small"
            onClick={() => onEdit(application)}>
            Edit
          </Button>
          <Button
            variant="danger"
            size="small"
            onClick={() => onDelete(application._id)}>
            Delete
          </Button>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.info}>
          <div className={styles.infoItem}>
            <span className={styles.label}>Status</span>
            <span
              className={styles.status}
              style={{ backgroundColor: getStatusColor(application.status) }}>
              {application.status}
            </span>
          </div>
          <div className={styles.infoItem}>
            <span className={styles.label}>Applied</span>
            <span>{formatDate(application.appliedDate)}</span>
          </div>
          {application.interviewDate && (
            <div className={styles.infoItem}>
              <span className={styles.label}>Interview</span>
              <span>{formatDate(application.interviewDate)}</span>
            </div>
          )}
        </div>
        {application.jobUrl && (
          <div className={styles.url}>
            <a
              href={application.jobUrl}
              target="_blank"
              rel="noopener noreferrer">
              🔗 View Job Posting
            </a>
          </div>
        )}
        {application.notes && (
          <div className={styles.notes}>
            <p>{application.notes}</p>
          </div>
        )}
      </div>
    </Card>
  );
};

export default ApplicationCard;
