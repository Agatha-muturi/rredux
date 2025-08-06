function Task({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedDesc, setEditedDesc] = useState(task.description);

  const handleEdit = () => {
    if (isEditing) {
      onEdit(task.id, editedDesc);
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className="flex items-center justify-between border p-2">
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={task.isDone} onChange={() => onToggle(task.id)} />
        {isEditing ? (
          <input
            className="border px-2"
            value={editedDesc}
            onChange={(e) => setEditedDesc(e.target.value)}
          />
        ) : (
          <span className={task.isDone ? "line-through text-gray-400" : ""}>
            {task.description}
          </span>
        )}
      </div>
      <div className="flex gap-2">
        <button onClick={handleEdit} className="text-blue-500">
          {isEditing ? "Save" : "Edit"}
        </button>
        <button onClick={() => onDelete(task.id)} className="text-red-500">
          Delete
        </button>
      </div>
    </div>
  );
}