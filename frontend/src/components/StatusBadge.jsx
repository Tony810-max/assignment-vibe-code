import { statuses } from "../utils/format";
export default function StatusBadge({ status }) {
  return (
    <span className={`status status-${status}`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current" />
      {statuses[status] || status}
    </span>
  );
}
