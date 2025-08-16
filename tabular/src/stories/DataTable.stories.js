import DataTable from "../Components/DataTable.jsx"; // 👈 ensure correct path + extension

export default {
  title: "Components/DataTable",
  component: DataTable,
  tags: ["autodocs"], // optional, helps with auto-generated docs
};

// 👇 Default story
export const Default = {
  args: {
    data: [
      { id: 1, name: "John Doe", age: 28 },
      { id: 2, name: "Jane Smith", age: 34 },
    ],
    columns: [
      { key: "id", label: "ID" },
      { key: "name", label: "Name" },
      { key: "age", label: "Age" },
    ],
  },
};

// 👇 Example with empty data
export const Empty = {
  args: {
    data: [],
    columns: [
      { key: "id", label: "ID" },
      { key: "name", label: "Name" },
      { key: "age", label: "Age" },
    ],
  },
};

// 👇 Example with loading state
export const Loading = {
  args: {
    loading: true,
    columns: [
      { key: "id", label: "ID" },
      { key: "name", label: "Name" },
      { key: "age", label: "Age" },
    ],
  },
};
