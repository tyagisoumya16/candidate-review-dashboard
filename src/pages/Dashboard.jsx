import React, { useState, useMemo } from "react";
import CandidateTable from "../components/CandidateTable";
import CandidateDetail from "../panels/CandidateDetail";
import { candidates as data } from "../data/dummyData";
import { calculatePriority } from "../utils/priorityEngine";

const Dashboard = () => {
  const [search, setSearch] = useState("");
  const [reviewFilter, setReviewFilter] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    let res = [...data];

    res = res.filter((c) =>
      c.name.toLowerCase().includes(search.toLowerCase())
    );

    if (reviewFilter === "reviewed") {
      res = res.filter((c) => c.reviewed);
    } else if (reviewFilter === "pending") {
      res = res.filter((c) => !c.reviewed);
    }

    return res;
  }, [search, reviewFilter]);

  const shortlisted = filtered.filter(
    (c) => ["P0", "P1"].includes(calculatePriority(c))
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-6">Candidate Dashboard</h1>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        <div className="bg-white p-4 rounded">Total: {data.length}</div>
        <div className="bg-white p-4 rounded">
          Reviewed: {data.filter(c => c.reviewed).length}
        </div>
        <div className="bg-white p-4 rounded">
          Shortlisted: {shortlisted.length}
        </div>
        <div className="bg-white p-4 rounded">
          Pending: {data.filter(c => !c.reviewed).length}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded mb-4 flex gap-4">
        <input
          placeholder="Search"
          className="border p-2"
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setReviewFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="reviewed">Reviewed</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white p-4 rounded">
        <CandidateTable candidates={filtered} onSelect={setSelected} />
      </div>

      {selected && (
        <CandidateDetail
          candidate={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;