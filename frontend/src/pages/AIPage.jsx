import { useEffect, useMemo, useState } from "react";
import { FaRobot, FaSpinner, FaPaperPlane } from "react-icons/fa";
import { getDatasets } from "../api/datasets";
import useAI from "../hooks/useAI";

export default function AIPage() {
    const [datasets, setDatasets] = useState([]);
    const [selectedDataset, setSelectedDataset] = useState("");
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            content: "Hello! I can analyze your datasets and answer business questions using Gemini. Pick a dataset and ask me anything."
        }
    ]);
    const [input, setInput] = useState("");
    const { chat, loading, error } = useAI();

    useEffect(() => {
        async function loadDatasets() {
            try {
                const response = await getDatasets();
                const data = response?.data || [];
                setDatasets(data);
                if (data[0]) {
                    setSelectedDataset(String(data[0].id));
                }
            } catch (err) {
                console.error(err);
            }
        }

        loadDatasets();
    }, []);

    const selectedDatasetName = useMemo(() => {
        return datasets.find((dataset) => String(dataset.id) === selectedDataset)?.filename || "No dataset selected";
    }, [datasets, selectedDataset]);

    async function handleSend() {
        const trimmed = input.trim();
        if (!trimmed || !selectedDataset) return;

        const userMessage = { role: "user", content: trimmed };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");

        const result = await chat(selectedDataset, trimmed);

        if (result?.answer) {
            setMessages((prev) => [...prev, { role: "assistant", content: result.answer }]);
        } else if (result?.message) {
            setMessages((prev) => [...prev, { role: "assistant", content: result.message }]);
        } else {
            setMessages((prev) => [...prev, { role: "assistant", content: "I could not generate a response right now." }]);
        }
    }

    return (
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
            <div className="glass-panel p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">AI analyst</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">Gemini-powered business conversations</h1>
                <p className="mt-3 text-slate-400">Ask questions about your uploaded data and get practical, insight-driven answers from Gemini.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
                <div className="panel-card">
                    <h2 className="text-xl font-semibold text-white">Dataset selector</h2>
                    <p className="mt-2 text-sm text-slate-400">Choose the dataset to analyze before sending questions.</p>

                    <select
                        value={selectedDataset}
                        onChange={(e) => setSelectedDataset(e.target.value)}
                        className="mt-5 w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none"
                    >
                        {datasets.map((dataset) => (
                            <option key={dataset.id} value={dataset.id}>
                                {dataset.filename}
                            </option>
                        ))}
                    </select>

                    <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm text-cyan-100">
                        <p className="font-semibold">Active dataset</p>
                        <p className="mt-1">{selectedDatasetName}</p>
                    </div>

                    <div className="mt-5 rounded-2xl border border-white/10 bg-slate-800/70 p-4 text-sm text-slate-400">
                        <p className="font-semibold text-white">Try asking</p>
                        <ul className="mt-3 space-y-2">
                            <li>• What are the biggest opportunities?</li>
                            <li>• Which factors hurt profitability?</li>
                            <li>• What should we focus on next?</li>
                        </ul>
                    </div>
                </div>

                <div className="panel-card flex h-[620px] flex-col">
                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-300"><FaRobot /></div>
                        <div>
                            <h2 className="text-xl font-semibold text-white">Gemini chat</h2>
                            <p className="text-sm text-slate-400">Real-time AI analysis for your selected dataset.</p>
                        </div>
                    </div>

                    <div className="mt-5 flex-1 space-y-3 overflow-y-auto rounded-2xl border border-white/10 bg-slate-950/50 p-4">
                        {messages.map((message, index) => (
                            <div key={index} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-7 ${message.role === "user" ? "bg-cyan-500 text-slate-950" : "bg-slate-800 text-slate-200"}`}>
                                    {message.content}
                                </div>
                            </div>
                        ))}
                        {loading && (
                            <div className="flex justify-start">
                                <div className="rounded-2xl bg-slate-800 px-4 py-3 text-sm text-slate-300">
                                    <span className="inline-flex items-center gap-2"><FaSpinner className="animate-spin" />Thinking...</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {error && <p className="mt-3 text-sm text-rose-300">{String(error)}</p>}

                    <div className="mt-4 flex gap-3">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter" && !event.shiftKey) {
                                    event.preventDefault();
                                    handleSend();
                                }
                            }}
                            className="min-h-24 flex-1 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none"
                            placeholder="Ask your next business question..."
                        />
                        <button
                            onClick={handleSend}
                            disabled={loading || !input.trim() || !selectedDataset}
                            className="rounded-2xl bg-cyan-500 px-4 py-3 text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            <FaPaperPlane />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}