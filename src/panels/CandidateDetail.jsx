import React, { useState, useEffect } from "react";
import PriorityBadge from "../components/PriorityBadge";
import { calculatePriority } from "../utils/priorityEngine";

const CandidateDetail = ({ candidate, onClose }) => {
  const [local, setLocal] = useState(candidate);

  useEffect(() => {
    setLocal(candidate);
  }, [candidate]);

  if (!local) return null;

  const update = (field, value) => {
    setLocal((prev) => ({
      ...prev,
      [field]: Number(value),
      reviewed: true,
    }));
  };

  return (
    <div className="fixed top-0 right-0 h-full w-96 bg-white shadow-xl p-6 overflow-y-auto z-50">

      <button onClick={onClose} className="mb-4">✖ Close</button>

      <h2 className="text-xl font-bold">{local.name}</h2>
      <p className="text-gray-500 mb-4">{local.college}</p>

      {/* Priority */}
      <PriorityBadge priority={calculatePriority(local)} />

      {/* -------- Assignment Evaluation -------- */}
      <div className="mt-6">
        <h3 className="font-semibold mb-2">Assignment Evaluation</h3>

        {[
          "ui_quality",
          "component_structure",
          "state_handling",
          "edge_cases",
          "accessibility",
        ].map((field) => (
          <div key={field} className="mb-2">
            <label className="text-sm">{field.replace("_", " ")}</label>
            <input
              type="range"
              min="0"
              max="100"
              value={local.assignment_score}
              onChange={(e) => update("assignment_score", e.target.value)}
              className="w-full"
            />
          </div>
        ))}
      </div>

      {/* -------- Video Evaluation -------- */}
      <div className="mt-6">
        <h3 className="font-semibold mb-2">Video Evaluation</h3>

        {[
          "clarity",
          "confidence",
          "architecture",
          "tradeoff",
          "communication",
        ].map((field) => (
          <div key={field} className="mb-2">
            <label className="text-sm">{field}</label>
            <input
              type="range"
              min="0"
              max="100"
              value={local.video_score}
              onChange={(e) => update("video_score", e.target.value)}
              className="w-full"
            />
          </div>
        ))}

        <textarea
          placeholder="Timestamp notes..."
          className="w-full border p-2 mt-2 rounded"
        />
      </div>
    </div>
  );
};

export default CandidateDetail;