import React from "react";
import { calculatePriority } from "../utils/priorityEngine";

const ComparisonView = ({ selected }) => {
  if (selected.length < 2) return null;

  return (
    <div className="bg-white p-4 mt-4 rounded shadow">
      <h2 className="font-bold mb-2">Comparison</h2>

      <div className="grid grid-cols-3 gap-4">
        {selected.map((c) => (
          <div key={c.id} className="border p-2 rounded">
            <h3 className="font-semibold">{c.name}</h3>
            <p>Assignment: {c.assignment_score}</p>
            <p>Video: {c.video_score}</p>
            <p>ATS: {c.ats_score}</p>
            <p>Priority: {calculatePriority(c)}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComparisonView;