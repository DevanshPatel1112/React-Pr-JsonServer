import { useState } from "react";
import { FiPlus } from "react-icons/fi";

const TaskCreator = ({ addTask }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="mb-8 relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-emerald-900 rounded-lg blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
      <div className="relative flex items-center bg-zinc-900 rounded-lg border border-zinc-800 focus-within:border-emerald-500/50 transition-colors">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="INITIALIZE NEW DIRECTIVE..."
          className="w-full bg-transparent px-6 py-4 outline-none text-zinc-100 placeholder-zinc-600 tracking-wide text-sm"
        />
        <button
          type="submit"
          className="mr-2 p-2 bg-zinc-800 text-zinc-400 hover:text-emerald-400 hover:bg-zinc-700 rounded-md transition-all duration-300 flex items-center gap-2"
        >
          <FiPlus size={20} />
        </button>
      </div>
    </form>
  );
};

export default TaskCreator;