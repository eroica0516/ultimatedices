import { useState, useEffect, useRef } from 'react';
import Die from './Die';
import HelpModal from './HelpModal';
import useShake from '../../hooks/useShake';
import { ArrowLeft, Play, FastForward } from 'lucide-react';

export default function RollerBoard({ dice, onBack, onViewHistory, onRollComplete, rollDuration = 1500 }) {
    const [results, setResults] = useState({});
    const [isRolling, setIsRolling] = useState(false);
    const [autoRollCount, setAutoRollCount] = useState(0);
    const [showHelp, setShowHelp] = useState(false);

    // Refs to handle closures and timeouts
    const autoRollRef = useRef(autoRollCount);
    const timerRef = useRef(null);
    const autoNextTimerRef = useRef(null);

    // Sync Ref with State
    useEffect(() => {
        autoRollRef.current = autoRollCount;
        if (autoRollCount === 0) {
            // If stopped, clear any pending next-roll timers
            if (autoNextTimerRef.current) clearTimeout(autoNextTimerRef.current);
        }
    }, [autoRollCount]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
            if (autoNextTimerRef.current) clearTimeout(autoNextTimerRef.current);
        };
    }, []);

    // Initialize results
    useEffect(() => {
        const initial = {};
        dice.forEach(d => initial[d.id] = '?');
        setResults(initial);
    }, []);

    const generateResult = (die) => {
        if (die.type === 'range') {
            const { min, max } = die.config;
            return Math.floor(Math.random() * (max - min + 1)) + min;
        } else {
            const { items } = die.config;
            if (!items || items.length === 0) return '?';
            return items[Math.floor(Math.random() * items.length)];
        }
    };

    const rollDice = async (isAuto = false) => {
        if (isRolling) return;
        setIsRolling(true);

        const duration = rollDuration;

        timerRef.current = setTimeout(() => {
            const newResults = {};
            const logEntries = [];

            dice.forEach(d => {
                const val = generateResult(d);
                newResults[d.id] = val;
                logEntries.push({ diceId: d.id, diceName: d.name, value: val, color: d.color, type: d.type });
            });

            setResults(newResults);
            setIsRolling(false);

            // Log the result
            if (onRollComplete) {
                onRollComplete({
                    results: logEntries,
                    timestamp: Date.now()
                });
            }

            // Handle auto-roll countdown
            if (autoRollRef.current > 0) {
                setAutoRollCount(prev => prev - 1);
            }

        }, duration);
    };

    // Auto-roll effect
    useEffect(() => {
        if (autoRollCount > 0 && !isRolling) {
            const timer = setTimeout(() => {
                rollDice(true);
            }, 100);
            return () => clearTimeout(timer);
        }
    }, [autoRollCount, isRolling]);

    const { isSupported, requestPermission, permissionGranted } = useShake(() => {
        if (!isRolling && autoRollCount === 0) {
            rollDice();
        }
    });

    // Calculate Total
    const total = Object.values(results).reduce((acc, val) => {
        if (typeof val === 'number') return acc + val;
        return acc;
    }, 0);

    return (
        <div className="flex flex-col h-full bg-[#f3f4f6]">
            {/* Top Bar - Screenshot Style */}
            <div className="flex-none flex justify-between items-center px-6 py-4 bg-transparent">
                <div className="text-xl font-medium text-gray-800">
                    Total: <span className="font-bold">{total}</span>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-slate-500 text-white text-sm font-medium rounded hover:bg-slate-600">
                        Get Pro $0.99
                    </button>
                    <button
                        onClick={() => setShowHelp(true)}
                        className="px-4 py-2 bg-slate-600 text-white text-sm font-medium rounded hover:bg-slate-700"
                    >
                        Dice Help
                    </button>
                </div>
            </div>

            {/* Main Area - Grid */}
            <div className="flex-1 overflow-y-auto min-h-0 flex items-center justify-center p-4">
                <div className="dice-grid">
                    {dice.map((d, i) => (
                        <Die
                            key={d.id}
                            data={d}
                            value={results[d.id] || '?'}
                            isRolling={isRolling}
                            index={i}
                        />
                    ))}
                </div>
            </div>

            {/* Bottom Controls - Screenshot Style */}
            <div className="flex-none bg-white border-t border-gray-200 p-4 safe-area-bottom">
                {/* Main Control Row */}
                <div className="flex items-center justify-between max-w-md mx-auto">
                    {/* Placeholder Logic for "Input" or "Select" from screenshot - just visual for now or navigation */}
                    <button onClick={onBack} className="p-4 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200">
                        <ArrowLeft size={24} />
                    </button>

                    {/* Roll Button - Big Center */}
                    <button
                        onClick={() => rollDice()}
                        disabled={isRolling || autoRollCount > 0}
                        className="w-20 h-20 bg-orange-500 hover:bg-orange-600 rounded-2xl flex items-center justify-center shadow-lg transform active:scale-95 transition-all text-white"
                    >
                        {isRolling ? (
                            <span className="animate-spin text-2xl">↻</span>
                        ) : (
                            <Play size={32} fill="currentColor" className="ml-1" />
                        )}
                    </button>

                    {/* Settings / Config */}
                    <button className="p-4 rounded-full bg-gray-100 text-blue-500 hover:bg-gray-200">
                        {/* Gear Icon equivalent */}
                        <div className="w-6 h-6 border-2 border-current border-dashed rounded-full animate-spin-slow"></div>
                    </button>
                </div>

                {/* Auto Roll Options (Mini) */}
                <div className="flex justify-center mt-4 gap-4 min-h-[40px] items-center">
                    {autoRollCount > 0 ? (
                        <button
                            onClick={() => setAutoRollCount(0)}
                            className="bg-red-100 text-red-600 px-6 py-2 rounded-full font-bold text-sm hover:bg-red-200 animate-pulse flex items-center gap-2"
                        >
                            <span className="w-2 h-2 bg-red-600 rounded-full animate-ping"></span>
                            Stop Auto ({autoRollCount})
                        </button>
                    ) : !isRolling && (
                        [5, 10, 50].map(num => (
                            <button
                                key={num}
                                onClick={() => setAutoRollCount(num)}
                                className="text-xs font-medium text-gray-500 hover:text-orange-500 transition-colors"
                            >
                                Auto {num}
                            </button>
                        ))
                    )}
                </div>
            </div>

            {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
        </div>
    );
}
