'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, MessageCircle, ChevronDown, User, ShieldCheck, Send } from 'lucide-react';

const initialQA = [
    {
        question: "Is this bag made of 100% genuine leather?",
        answer: "Yes, all our bags are crafted from 100% full-grain genuine leather, ensuring durability and a natural aging process that develops a beautiful patina over time.",
        user: "Tanvir H.",
        date: "3 days ago",
        verified: true
    },
    {
        question: "How should I care for this leather product?",
        answer: "We recommend using a specialized leather conditioner every 3-6 months. Keep it away from prolonged direct sunlight and moisture to maintain its quality and texture.",
        user: "Sabrina K.",
        date: "2 weeks ago",
        verified: true
    }
];

export default function ProductQA() {
    const [qaList, setQaList] = useState(initialQA);
    const [newQuestion, setNewQuestion] = useState("");
    const [isAsking, setIsAsking] = useState(false);
    const [expandedIndex, setExpandedIndex] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newQuestion.trim()) return;

        const question = {
            question: newQuestion,
            answer: "Our craftsmanship experts will answer your question shortly.",
            user: "You",
            date: "Just now",
            verified: false
        };

        setQaList([question, ...qaList]);
        setNewQuestion("");
        setIsAsking(false);
    };

    return (
        <div className="bg-white rounded-none p-6 border border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <div>
                    <h2 className="text-2xl font-bold text-secondary flex items-center gap-3">
                        <MessageCircle className="text-primary" />
                        Questions & Answers
                    </h2>
                    <p className="text-gray-500 mt-1">Have a question? Our leather experts are here to help.</p>
                </div>

                <button
                    onClick={() => setIsAsking(!isAsking)}
                    className="px-6 py-3 text-sm font-bold bg-secondary text-white hover:bg-primary transition-all uppercase tracking-widest flex items-center gap-2 self-start cursor-pointer"
                >
                    {isAsking ? "Cancel" : "Ask a Question"}
                </button>
            </div>

            <AnimatePresence>
                {isAsking && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden mb-10"
                    >
                        <form onSubmit={handleSubmit} className="bg-gray-50 p-6 rounded-none border border-gray-200">
                            <label className="block text-xs font-black text-gray-700 mb-3 uppercase tracking-[0.2em]">Your Question</label>
                            <textarea
                                value={newQuestion}
                                onChange={(e) => setNewQuestion(e.target.value)}
                                placeholder="Ex: Is the shoulder strap adjustable?"
                                className="w-full bg-white border border-gray-200 rounded-none px-4 py-3 min-h-[120px] outline-none focus:border-primary transition-all text-sm"
                            />
                            <div className="mt-4 flex justify-end">
                                <button
                                    type="submit"
                                    className="px-8 py-3 bg-primary text-white font-bold text-xs uppercase tracking-widest hover:bg-secondary transition-all flex items-center gap-2 cursor-pointer"
                                >
                                    Post Question <Send size={14} />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="space-y-8">
                {qaList?.length > 0 ? (
                    qaList?.map((item, idx) => (
                        <div key={idx} className="border-b border-gray-100 last:border-0 pb-8 last:pb-0">
                            <div
                                className="flex items-start gap-4 cursor-pointer group"
                                onClick={() => setExpandedIndex(expandedIndex === idx ? null : idx)}
                            >
                                <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center flex-shrink-0 text-gray-400 group-hover:bg-cream group-hover:text-primary transition-colors">
                                    <HelpCircle size={20} />
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-wrap items-center gap-2 mb-2">
                                        <span className="font-bold text-secondary group-hover:text-primary transition-colors">
                                            {item.question}
                                        </span>
                                        {item.verified && (
                                            <div className="bg-orange-50 text-primary text-[10px] font-black uppercase px-2 py-0.5 rounded flex items-center gap-1">
                                                <ShieldCheck size={10} /> Expert Verified
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex items-center gap-3 text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-4">
                                        <span className="flex items-center gap-1"><User size={12} /> {item.user}</span>
                                        <span>•</span>
                                        <span>{item.date}</span>
                                    </div>

                                    <div className={`text-gray-600 text-sm leading-relaxed transition-all ${expandedIndex === idx ? "" : "line-clamp-2"}`}>
                                        <span className="font-bold text-primary mr-2 uppercase text-[10px] tracking-widest">Master Lather Expert:</span>
                                        {item.answer}
                                    </div>

                                    <button className="text-primary text-[10px] uppercase tracking-widest font-black mt-3 flex items-center gap-1 hover:underline cursor-pointer">
                                        {expandedIndex === idx ? "Collapse" : "Read full answer"}
                                        <ChevronDown size={14} className={`transition-transform duration-300 ${expandedIndex === idx ? "rotate-180" : ""}`} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-16">
                        <MessageCircle size={48} className="mx-auto mb-4 text-gray-200" />
                        <p className="text-gray-400 font-medium">No questions yet. Be the first to ask!</p>
                    </div>
                )}
            </div>

            {/* Trust Badge */}
            <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-5 text-gray-500">
                <div className="w-14 h-14 bg-cream text-primary rounded-full flex items-center justify-center shrink-0 border border-orange-100">
                    <ShieldCheck size={28} />
                </div>
                <div className="text-center sm:text-left">
                    <p className="text-sm font-bold text-secondary uppercase tracking-wider">True Craftsmanship Verified</p>
                    <p className="text-xs mt-1">All our answers are provided by Master Lather's senior artisans with decades of experience in high-end leather design.</p>
                </div>
            </div>
        </div>
    );
}
