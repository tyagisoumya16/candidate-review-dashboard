import React from "react";
import PriorityBadge from "./PriorityBadge";
import { calculatePriority } from "../utils/priorityEngine";

const CandidateTable = ({ candidates, onSelect }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">

        <thead className="bg-gray-100 text-gray-700">
          <tr className="text-left">
            <th className="p-3">Name</th>
            <th className="p-3">College</th>
            <th className="p-3">Assignment</th>
            <th className="p-3">Video</th>
            <th className="p-3">ATS</th>
            <th className="p-3">Priority</th>
          </tr>
        </thead>

        <tbody>
          {candidates.map((c) => {
            const priority = calculatePriority(c);

            return (
              <tr
                key={c.id}
                onClick={() => onSelect(c)}
                className="border-b hover:bg-gray-50 cursor-pointer transition"
              >
                <td className="p-3 font-medium">{c.name}</td>
                <td className="p-3 text-gray-600">{c.college}</td>
                <td className="p-3">{c.assignment_score}</td>
                <td className="p-3">{c.video_score}</td>
                <td className="p-3">{c.ats_score}</td>

                <td className="p-3">
                  <PriorityBadge priority={priority} />
                </td>
              </tr>
            );
          })}
        </tbody>

      </table>
    </div>
  );
};

export default CandidateTable;