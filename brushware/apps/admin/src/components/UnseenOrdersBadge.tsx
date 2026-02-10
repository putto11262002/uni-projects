import React from "react";
import "./badge.css";
interface UnseenOrdersBadgeProps {
  count: number;
}

const UnseenOrdersBadge: React.FC<UnseenOrdersBadgeProps> = ({ count }) => {
  return (
    <div className="badge">
      {count > 0 && <span className="badge-count">{count}</span>}
    </div>
  );
};

export default UnseenOrdersBadge;
