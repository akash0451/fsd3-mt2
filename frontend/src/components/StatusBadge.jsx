const STATUS_CLASS_MAP = {
  Pending: 'status-badge status-pending',
  'In Progress': 'status-badge status-in-progress',
  Resolved: 'status-badge status-resolved',
};

function StatusBadge({ status }) {
  const badgeClass = STATUS_CLASS_MAP[status] || 'status-badge';
  return (
    <span className={badgeClass}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
}

export default StatusBadge;
