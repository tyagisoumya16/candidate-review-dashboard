import React from "react";

const colors = {
  P0: "bg-green-500",
  P1: "bg-yellow-400",
  P2: "bg-orange-400",
  P3: "bg-red-500",
};

const PriorityBadge = ({ priority }) => {
  return (
    <span className={`px-2 py-1 text-white rounded ${colors[priority]}`}>
      {priority}
    </span>
  );
};

export default PriorityBadge;