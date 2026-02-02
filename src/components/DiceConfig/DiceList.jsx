import { Trash2, Edit2 } from 'lucide-react';

export default function DiceList({ dice, onRemove }) {
    if (dice.length === 0) {
        return (
            <div className="text-center py-8 text-muted">
                <p>No dice added yet.</p>
                <p className="text-xs mt-1">Add up to 9 dice to start rolling!</p>
            </div>
        );
    }

    return (
        <div className="dice-config-grid">
            {dice.map((d) => (
                <div
                    key={d.id}
                    className="dice-config-card bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-between animate-fade-in hover:shadow-md transition-shadow aspect-square"
                >
                    <div className="flex flex-col items-center gap-2 flex-1 justify-center">
                        <div
                            className="w-12 h-12 rounded-lg flex items-center justify-center text-xs font-bold shadow-sm border border-black/5"
                            style={{ background: d.color, color: '#fff' }}
                        >
                            {d.type === 'range' ? '1-N' : d.type === 'series-num' ? '1,2' : 'Abc'}
                        </div>
                        <div className="text-center">
                            <div className="font-semibold text-gray-800 text-sm">{d.name}</div>
                            <div className="text-xs text-gray-500 mt-1">
                                {d.type === 'range' && `${d.config.min}-${d.config.max}`}
                                {d.type === 'series-num' && d.config.items.join(',')}
                                {d.type === 'series-text' && d.config.items.slice(0, 2).join(',')}
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => onRemove(d.id)}
                        className="p-2 text-gray-400 hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors border-none bg-transparent mt-2"
                        aria-label="Delete"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            ))}
        </div>
    );
}
