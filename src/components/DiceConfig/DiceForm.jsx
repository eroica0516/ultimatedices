import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Plus, X, Type, Hash, ArrowRightLeft, Play } from 'lucide-react';
import { clsx } from 'clsx';

// Color palette for dice
const DICE_COLORS = [
    '#6366f1', // Indigo
    '#ec4899', // Pink
    '#f59e0b', // Amber
    '#10b981', // Emerald
    '#8b5cf6', // Violet
    '#ef4444', // Red
    '#06b6d4', // Cyan
    '#f97316', // Orange
    '#14b8a6', // Teal
];

export default function DiceForm({ onAdd, onCancel, existingColors = [], showStartButton, onStartRolling, canStartRolling }) {
    const [type, setType] = useState('range'); // range, series-num, series-text
    const [name, setName] = useState('');

    // Get a random color that hasn't been used
    const getRandomColor = () => {
        const availableColors = DICE_COLORS.filter(c => !existingColors.includes(c));
        if (availableColors.length === 0) {
            // All colors used, pick random from full palette
            return DICE_COLORS[Math.floor(Math.random() * DICE_COLORS.length)];
        }
        return availableColors[Math.floor(Math.random() * availableColors.length)];
    };

    const [color, setColor] = useState(getRandomColor());

    // Update color when form is reset or existingColors changes
    useEffect(() => {
        setColor(getRandomColor());
    }, [existingColors.length]);

    // Type specific state
    const [min, setMin] = useState(1);
    const [max, setMax] = useState(6);
    const [seriesContent, setSeriesContent] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        let config = {};
        if (type === 'range') {
            config = { min: Number(min), max: Number(max) };
        } else if (type === 'series-num') {
            config = { items: seriesContent.split(',').map(n => Number(n.trim())).filter(n => !isNaN(n)) };
        } else {
            config = { items: seriesContent.split(',').map(s => s.trim()).filter(s => s) };
        }

        const newDice = {
            id: uuidv4(),
            name: name || `Dice ${type}`,
            type,
            config,
            color
        };

        onAdd(newDice);
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/40 flex flex-col gap-4 text-left shadow-sm">
            <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                <h3 className="font-bold text-lg text-gray-800">Add New Dice</h3>
                {onCancel && <button type="button" onClick={onCancel} className="p-1 text-gray-400 hover:text-gray-600"><X size={16} /></button>}
            </div>

            {/* Basic Info */}
            <div className="flex gap-2">
                <div className="flex-1">
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Name (Optional)</label>
                    <input
                        type="text"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded p-2 text-gray-800 placeholder:text-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                        placeholder="e.g. Damage Die"
                    />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Color</label>
                    <div className="relative">
                        <input
                            type="color"
                            value={color}
                            onChange={e => setColor(e.target.value)}
                            className="h-[38px] w-[40px] rounded cursor-pointer opacity-0 absolute inset-0 z-10"
                        />
                        <div className="h-[38px] w-[40px] rounded border border-gray-200 shadow-sm" style={{ backgroundColor: color }}></div>
                    </div>
                </div>
            </div>

            {/* Type Selection */}
            <div>
                <label className="block text-xs font-semibold text-gray-500 mb-2">Type</label>
                <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
                    <TypeButton
                        active={type === 'range'}
                        onClick={() => setType('range')}
                        icon={<ArrowRightLeft size={16} />}
                        label="Range"
                    />
                    <TypeButton
                        active={type === 'series-num'}
                        onClick={() => setType('series-num')}
                        icon={<Hash size={16} />}
                        label="Numbers"
                    />
                    <TypeButton
                        active={type === 'series-text'}
                        onClick={() => setType('series-text')}
                        icon={<Type size={16} />}
                        label="Text"
                    />
                </div>
            </div>

            {/* Dynamic Config */}
            <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 shadow-inner">
                {type === 'range' && (
                    <div className="flex gap-4 items-center">
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Min</label>
                            <input
                                type="number"
                                value={min}
                                onChange={e => setMin(e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded p-2 text-center font-mono text-gray-800 focus:border-blue-500 outline-none"
                            />
                        </div>
                        <span className="text-gray-400 font-medium">- to -</span>
                        <div>
                            <label className="block text-xs font-medium text-gray-500 mb-1">Max</label>
                            <input
                                type="number"
                                value={max}
                                onChange={e => setMax(e.target.value)}
                                className="w-full bg-white border border-gray-200 rounded p-2 text-center font-mono text-gray-800 focus:border-blue-500 outline-none"
                            />
                        </div>
                    </div>
                )}

                {(type === 'series-num' || type === 'series-text') && (
                    <div>
                        <label className="block text-xs font-medium text-gray-500 mb-1">
                            {type === 'series-num' ? 'Numbers (comma separated)' : 'Text Options (comma separated)'}
                        </label>
                        <textarea
                            value={seriesContent}
                            onChange={e => setSeriesContent(e.target.value)}
                            placeholder={type === 'series-num' ? "2, 4, 8, 16, 32" : "Cat, Dog, Elephant"}
                            className="w-full bg-white border border-gray-200 rounded p-2 text-sm text-gray-800 min-h-[60px] focus:border-blue-500 outline-none"
                        />
                    </div>
                )}
            </div>

            <div className="flex gap-2">
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-all">
                    <Plus size={18} />
                    Add Dice
                </button>
                {showStartButton && (
                    <button
                        type="button"
                        onClick={onStartRolling}
                        disabled={!canStartRolling}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-green-500/20 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Play size={18} fill="currentColor" />
                        Start Rolling
                    </button>
                )}
            </div>
        </form>
    );
}

function TypeButton({ active, onClick, icon, label }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={clsx(
                "flex-1 flex flex-col items-center justify-center py-2 px-1 text-xs gap-1 rounded-md transition-all",
                active ? "bg-white text-blue-600 shadow-sm font-bold" : "text-gray-500 hover:text-gray-700 hover:bg-white/50"
            )}
        >
            {icon}
            <span>{label}</span>
        </button>
    );
}
