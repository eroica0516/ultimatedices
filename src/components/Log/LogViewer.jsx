import { ArrowLeft, Trash2 } from 'lucide-react';
import { useRef, useEffect } from 'react';

export default function LogViewer({ logs, onClear, maxEntries, onViewHistory, showBackButton, onBack }) {
    const scrollRef = useRef(null);

    const displayLogs = maxEntries ? logs.slice(-maxEntries).reverse() : [...logs].reverse();

    // Show empty state only if there are no logs at all
    if (logs.length === 0 && !showBackButton) return (
        <div className="h-full flex items-center justify-center text-xs text-gray-400">
            No history yet
        </div>
    );

    return (
        <div className="h-full w-full bg-slate-900 flex flex-col">
            {/* Header - Fixed at top */}
            <div className="flex justify-between items-center px-4 bg-slate-900 border-b border-white/5 z-10 h-10 flex-shrink-0">
                <div className="flex items-center gap-2">
                    {showBackButton && (
                        <button
                            onClick={onBack}
                            className="text-slate-400 hover:text-white transition-colors"
                        >
                            <ArrowLeft size={18} />
                        </button>
                    )}
                    <span className="text-slate-300 text-sm font-medium">
                        History {logs.length > 0 && `(${logs.length})`}
                    </span>
                </div>
                <div className="flex items-center gap-2">
                    {onViewHistory && (
                        <button
                            onClick={onViewHistory}
                            className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
                        >
                            View All
                        </button>
                    )}
                    {logs.length > 0 && (
                        <button
                            onClick={onClear}
                            className="flex items-center gap-1 text-xs text-red-400 hover:text-red-300 transition-colors"
                        >
                            <Trash2 size={14} />
                            Clear
                        </button>
                    )}
                </div>
            </div>

            {/* Scrollable Log List */}
            <div ref={scrollRef} className="flex-1 overflow-y-scroll px-4 py-2 space-y-1 custom-scrollbar min-h-0">
                {displayLogs.length === 0 ? (
                    <div className="text-slate-500 text-sm text-center py-8">No rolls yet</div>
                ) : (
                    displayLogs.map((log) => (
                        <div key={log.id} className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                            {/* Timestamp and Roll Number */}
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', padding: '0 4px' }}>
                                <span className="text-slate-400 text-xs font-mono">
                                    {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                                </span>
                                <span style={{ backgroundColor: 'rgba(30, 58, 138, 0.5)', color: '#93c5fd', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold', fontSize: '11px' }}>
                                    #{log.rollNumber || '?'}
                                </span>
                            </div>

                            {/* Result Row */}
                            <div style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
                                {log.results.map((res, i) => (
                                    <div key={i} className="bg-slate-800 border border-slate-700 shadow-sm" style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '6px' }}>
                                        <span style={{ height: '6px', width: '6px', borderRadius: '50%', backgroundColor: res.color || '#cbd5e1', flexShrink: 0 }}></span>
                                        <span style={{ fontFamily: 'sans-serif', fontWeight: 800, color: 'white', fontSize: '16px', lineHeight: 1 }}>{res.value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
