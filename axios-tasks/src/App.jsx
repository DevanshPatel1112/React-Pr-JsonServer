import { useEffect, useState } from "react";
import axios from "axios";
import TaskCreator from "./components/TaskCreator";
import TaskBoard from "./components/TaskBoard";
import { FiActivity } from "react-icons/fi";

const ENDPOINT = "http://localhost:5000/todos";

function App() {
  const [records, setRecords] = useState([]);
  const [busy, setBusy] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setBusy(true);
    try {
      const res = await axios.get(ENDPOINT);
      setRecords(res.data);
    } catch (error) {
      console.error("Database connection failed", error);
    }
    setBusy(false);
  };

  const addTask = async (title) => {
    await axios.post(ENDPOINT, { title, completed: false });
    loadData();
  };

  const changeStatus = async (id, current) => {
    await axios.patch(`${ENDPOINT}/${id}`, { completed: !current });
    loadData();
  };

  const removeTask = async (id) => {
    await axios.delete(`${ENDPOINT}/${id}`);
    loadData();
  };

  const pendingCount = records.filter(x => !x.completed).length;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex justify-center px-4 py-12 lg:py-24 font-sans selection:bg-emerald-500/30">
      <div className="w-full max-w-2xl">
        
        {/* Header section */}
        <header className="mb-10 flex items-end justify-between border-b border-zinc-800 pb-6">
          <div>
            <div className="flex items-center gap-3 mb-2 text-emerald-400">
              <FiActivity size={24} className="animate-pulse" />
              <span className="text-sm font-bold tracking-widest uppercase">System Online</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase">Axios Matrix.</h1>
          </div>
          
          <div className="text-right">
            <div className="text-4xl font-black text-emerald-400 leading-none">{pendingCount}</div>
            <div className="text-xs tracking-widest uppercase text-zinc-500 mt-1">Active Ops</div>
          </div>
        </header>

        {/* Components */}
        <TaskCreator addTask={addTask} />

        {busy ? (
          <div className="flex justify-center items-center py-20">
            <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : (
          <TaskBoard
            tasks={records}
            changeStatus={changeStatus}
            removeTask={removeTask}
          />
        )}
      </div>
    </div>
  );
}

export default App;