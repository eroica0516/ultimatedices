import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import DiceForm from './components/DiceConfig/DiceForm';
import DiceList from './components/DiceConfig/DiceList';
import RollerBoard from './components/Rolling/RollerBoard';
import LogViewer from './components/Log/LogViewer';
import { Play } from 'lucide-react';
import './index.css';

function App() {
  const [view, setView] = useState('config'); // config, rolling, history
  const [dice, setDice] = useState([]);
  const [logs, setLogs] = useState([]);
  const [rollCount, setRollCount] = useState(0);
  const [rollDuration, setRollDuration] = useState(0); // Changed to 0ms for fast testing

  const addDice = (newDice) => {
    if (dice.length >= 9) return;
    setDice([...dice, newDice]);
  };

  const removeDice = (id) => {
    setDice(dice.filter(d => d.id !== id));
  };

  const handleRollComplete = (logData) => {
    const newCount = rollCount + 1;
    setRollCount(newCount);
    const newLog = {
      id: uuidv4(),
      rollNumber: newCount,
      ...logData
    };
    setLogs(prev => [...prev, newLog]);
  };

  const clearLogs = () => {
    setLogs([]);
    setRollCount(0);
  };

  return (
    <div className="app-container">
      <header className="py-6 flex-none text-center">
        <h1 className="text-4xl font-extrabold text-blue-600 mb-2">Ultimate Dice</h1>
        <p className="text-gray-500 text-sm">
          {view === 'config' ? 'Configure your dice set' : view === 'history' ? 'Roll History' : 'Ready to Roll'}
        </p>
      </header>

      <main className={`flex-1 w-full max-w-md mx-auto relative flex flex-col bg-white/50 backdrop-blur rounded-3xl shadow-xl border border-white/20 min-h-0 ${view === 'history' ? '' : 'gap-4'}`}>
        {view === 'config' && (
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Global Settings */}
            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <label className="block text-sm font-bold text-gray-700 mb-2 flex justify-between">
                <span>Roll Duration</span>
                <span className="text-blue-600">{(rollDuration / 1000).toFixed(1)}s</span>
              </label>
              <input
                type="range"
                min="100"
                max="5000"
                step="100"
                value={rollDuration}
                onChange={(e) => setRollDuration(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>Fast (0.1s)</span>
                <span>Slow (5s)</span>
              </div>
            </div>

            {/* Add Dice Form - Moved to top */}
            {dice.length < 9 ? (
              <DiceForm
                onAdd={addDice}
                existingColors={dice.map(d => d.color)}
                showStartButton={true}
                onStartRolling={() => setView('rolling')}
                canStartRolling={dice.length > 0}
              />
            ) : (
              <>
                <div className="p-4 bg-yellow-50 text-yellow-600 rounded-xl text-center border border-yellow-200">
                  Max 9 dice reached
                </div>
                <button
                  onClick={() => setView('rolling')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-500/20 active:scale-95 transition-all"
                >
                  <Play size={18} fill="currentColor" />
                  Start Rolling
                </button>
              </>
            )}

            {/* Dice List */}
            <DiceList dice={dice} onRemove={removeDice} />
          </div>
        )}

        {view === 'rolling' && (
          <div className="flex-1 min-h-0 flex flex-col h-full">
            <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
              <RollerBoard
                dice={dice}
                onBack={() => setView('config')}
                onRollComplete={handleRollComplete}
                rollDuration={rollDuration}
              />
            </div>
            {/* Recent Log Container - Fixed Height */}
            <div className="flex-none bg-slate-900 w-full shrink-0 shadow-2xl z-20 relative rounded-t-3xl overflow-hidden h-[40vh] flex flex-col border-t-4 border-blue-500/50">
              <LogViewer
                logs={logs}
                onClear={clearLogs}
                maxEntries={5}
                onViewHistory={() => setView('history')}
              />
            </div>
          </div>
        )}

        {view === 'history' && (
          <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <LogViewer logs={logs} onClear={clearLogs} showBackButton onBack={() => setView('rolling')} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
