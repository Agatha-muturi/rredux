function ListTask({ tasks, onToggle, onDelete, onEdit }) {
  return (
    <div className="space-y-2">
      {tasks.map((task) => (
        <Task
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}