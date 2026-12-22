import { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);
  const [buildStatus, setBuildStatus] = useState('Passing ✅');
  const [logs, setLogs] = useState([
    '✔ Checkout repository',
    '✔ Setup Node.js environment',
    '✔ Install dependencies (npm ci)',
    '✔ Build & Test passed',
  ]);

  const triggerSimulation = () => {
    setBuildStatus('Running... ⏳');
    setLogs(['⏳ Starting workflow run...']);

    setTimeout(() => {
      setBuildStatus('Passing ✅');
      setLogs([
        '✔ Checkout repository',
        '✔ Setup Node.js environment',
        '✔ Install dependencies (npm ci)',
        `✔ Build #${count + 1} succeeded`,
      ]);
      setCount((prev) => prev + 1);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 font-sans">
      <div className="max-w-lg w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div>
            <span className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
              CI/CD Practice App
            </span>
            <h1 className="text-2xl font-bold mt-1">
              GitHub Actions Dashboard
            </h1>
          </div>
          <span className="px-3 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
            {buildStatus}
          </span>
        </div>

        {/* Description */}
        <p className="text-slate-400 text-sm mb-6 leading-relaxed">
          Hello! This React app is built to test automated workflows, build checks, and deployments using <strong className="text-slate-200">GitHub Actions</strong>.
        </p>

        {/* Stats & Interactive Section */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400">Simulated Runs</p>
            <p className="text-2xl font-bold text-white mt-1">{count}</p>
          </div>
          <div className="bg-slate-950/60 border border-slate-800 rounded-xl p-4">
            <p className="text-xs text-slate-400">Target Branch</p>
            <p className="text-lg font-mono text-sky-400 mt-1">main</p>
          </div>
        </div>

        {/* Mock Terminal Logs */}
        <div className="bg-black/60 border border-slate-800 rounded-xl p-4 mb-6 font-mono text-xs text-slate-300 space-y-1.5">
          {logs.map((log, index) => (
            <div key={index}>{log}</div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={triggerSimulation}
            className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-medium py-2.5 px-4 rounded-xl transition cursor-pointer"
          >
            Simulate Workflow Run
          </button>
          <button
            onClick={() => setCount(0)}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium py-2.5 px-4 rounded-xl transition cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
