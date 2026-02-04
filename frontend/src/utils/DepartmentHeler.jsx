export const DepartmentButton = ({ onEdit, onDelete }) => {
    return (
      <div className="flex gap-2">
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded"
          onClick={onEdit}
        >
          Edit
        </button>
        <button
          className="bg-red-500 text-white px-3 py-1 rounded"
          onClick={onDelete}
        >
          Delete
        </button>
      </div>
    );
  };
  
  export const column = [
    {
      name: "S.No",
      selector: row => row.sno,
      sortable: true,
    },
    {
      name: "Department Name",
      selector: row => row.dep_name,
      sortable: true,
    },
    {
      name: "Action",
      selector: row => row.action,
    }
  ];
  