import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import { createPortal } from 'react-dom';

export default function HelpModal({ onClose }) {
    return createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 25
                }}
                className="bg-white text-gray-800 rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative"
            >
                {/* Header */}
                <div className="bg-blue-600 p-4 flex justify-between items-center text-white">
                    <h2 className="text-xl font-bold">How to Use Ultimate Dice</h2>
                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-blue-700 rounded-full transition-colors active:scale-95"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">

                    <section>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-blue-600 mb-2">
                            🎲 Configure Dice
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            Create your perfect dice set! Choose <strong>Range</strong> for numbers (e.g., 1-20) or <strong>Custom</strong> for text choices (e.g., Pizza, Burger, Taco).
                        </p>
                    </section>

                    <section>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-blue-600 mb-2">
                            ⚡ How to Roll
                        </h3>
                        <ul className="list-disc pl-5 text-gray-600 space-y-1 text-sm">
                            <li>Tap the big <strong>Play Button</strong> to roll instantly.</li>
                            <li><strong>Shake Your Device</strong> to simulate a real dice throw! (Mobile only)</li>
                        </ul>
                    </section>

                    <section>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-blue-600 mb-2">
                            🔄 Auto Roll
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            Need to generate a lot of results? Use the <strong>Auto 5</strong>, <strong>10</strong>, or <strong>50</strong> buttons to let the app roll for you automatically.
                        </p>
                    </section>

                    <section>
                        <h3 className="flex items-center gap-2 font-bold text-lg text-blue-600 mb-2">
                            📜 History Log
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            View your past rolls in the history panel at the bottom. The most recent rolls appear at the top.
                        </p>
                    </section>

                </div>

                {/* Footer */}
                <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
                    <button
                        onClick={onClose}
                        className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30 active:scale-95"
                    >
                        Got it!
                    </button>
                </div>
            </motion.div>
        </div>,
        document.body
    );
}
