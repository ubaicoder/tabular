import React, { useState } from "react";

export default function DataTable({ data, columns, loading = false }) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Sorting logic
  const sortedData = React.useMemo(() => {
    let sortableData = [...data];
    if (sortConfig.key) {
      sortableData.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === "asc" ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableData;
  }, [data, sortConfig]);

  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  if (loading) {
    return <div className="text-center p-4">Loading...</div>;
  }

  if (!loading && (!data || data.length === 0)) {
    return <div className="text-center p-4 text-muted">No data available</div>;
  }

  return (
    <table className="table table-striped table-bordered">
      <thead className="table-dark">
        <tr>
          {columns.map((col) => (
            <th
              key={col.accessor}
              onClick={() => requestSort(col.accessor)}
              style={{ cursor: "pointer" }}
            >
              {col.header}{" "}
              {sortConfig.key === col.accessor &&
                (sortConfig.direction === "asc" ? "▲" : "▼")}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {sortedData.map((row, idx) => (
          <tr key={idx}>
            {columns.map((col) => (
              <td key={col.accessor}>{row[col.accessor]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
