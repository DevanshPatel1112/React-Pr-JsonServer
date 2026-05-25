import { FiTrash2, FiCheck } from "react-icons/fi";

const TaskBoard = ({ tasks, changeStatus, removeTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 border border-dashed border-zinc-800 rounded-lg">
        <p className="text-zinc-500 tracking-widest uppercase text-sm">No active operations.</p>
      </div>
    );
  }

  // Sort tasks so completed ones fall to the bottom
  const sortedTasks = [...tasks].sort((a, b) => Number(a.completed) - Number(b.completed));

  return (
    <div className="space-y-3">
      {sortedTasks.map((task) => (
        <div
          key={task.id}
          className={`group flex items-center justify-between p-5 rounded-lg border transition-all duration-300 ${
            task.completed
              ? "bg-zinc-950/50 border-zinc-900 opacity-60"
              : "bg-zinc-900 border-zinc-800 hover:border-zinc-700 shadow-lg"
          }`}
        >
          <div className="flex items-center gap-4">
            {/* Custom Checkbox */}
            <button
              onClick={() => changeStatus(task.id, task.completed)}
              className={`w-6 h-6 rounded flex items-center justify-center transition-all duration-300 border ${
                task.completed
                  ? "bg-emerald-500/20 border-emerald-500 text-emerald-400"
                  : "border-zinc-600 group-hover:border-emerald-500/50 text-transparent"
              }`}
            >
              <FiCheck size={14} className={task.completed ? "opacity-100" : "opacity-0"} />
            </button>
            
            {/* Task Title */}
            <span className={`text-base tracking-wide transition-all ${
              task.completed ? "text-zinc-500 line-through" : "text-zinc-100"
            }`}>
              {task.title}
            </span>
          </div>

          {/* Delete Button */}
          <button
            onClick={() => removeTask(task.id)}
            className="text-zinc-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all duration-300 p-2 rounded hover:bg-red-500/10"
          >
            <FiTrash2 size={18} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default TaskBoard;