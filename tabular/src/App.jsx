import React from "react";
import DataTable from "./Components/DataTable.jsx";

function App() {
  const columns = [
    { header: "ID", accessor: "id" },
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
  ];

  const data = [
    { id: 3, name: "Charlie", email: "charlie@outlook.com" },
    { id: 1, name: "Alice", email: "alice@gmail.com" },
    { id: 2, name: "Bob", email: "bob@yahoo.com" },
  ];

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Sortable User Table</h2>
      <DataTable data={data} columns={columns} />

      <h4 className="mt-5">Empty Table Example</h4>
      <DataTable data={[]} columns={columns} />

      <h4 className="mt-5">Loading Table Example</h4>
      <DataTable data={[]} columns={columns} loading={true} />
    </div>
  );
}

export default App;
