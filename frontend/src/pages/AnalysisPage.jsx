import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { FaRobot, FaSpinner } from "react-icons/fa";
import useAnalysis from "../hooks/useAnalysis";
import useAI from "../hooks/useAI";

export default function AnalysisPage() {
    const { datasetId } = useParams();
    const { analysis, loading, error } = useAnalysis(datasetId);
    const { chat, loading: aiLoading } = useAI();
    const [question, setQuestion] = useState("");
    const [response, setResponse] = useState(null);

    const summary = useMemo(() => {
        if (!analysis) return null;

        const eda = analysis?.eda || {};
        const summaryText = typeof eda === "object" && eda?.executive_summary
            ? Object.entries(eda.executive_summary)
                .map(([key, value]) => `${key.replace(/_/g, " ")}: ${value}`)
                .join(" • ")
            : "Insights are being prepared.";

        return {
            rows: analysis?.rows || analysis?.eda?.rows || "—",
            columns: analysis?.columns || analysis?.eda?.columns || "—",
            summary: summaryText
        };
    }, [analysis]);

    async function handleAskAI() {
        if (!question.trim()) return;
        const result = await chat(datasetId, question);
        setResponse(result);
    }

    if (loading) {
        return <div className="panel-card text-slate-300">Loading analysis...</div>;
    }

    if (error) {
        return <div className="panel-card text-rose-300">Failed to load analysis.</div>;
    }

    return (
        <div className="space-y-6">
            <div className="glass-panel p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Analysis center</p>
                <h1 className="mt-2 text-3xl font-semibold text-white">Dataset insights and AI guidance</h1>
                <p className="mt-3 text-slate-400">Review your analytical summary and ask questions to the assistant about this dataset.</p>
            </div>

            <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
                <div className="panel-card">
                    <h2 className="text-xl font-semibold text-white">Analytical snapshot</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                            <p className="text-sm text-slate-400">Rows</p>
                            <p className="mt-1 text-2xl font-semibold text-white">{summary?.rows}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                            <p className="text-sm text-slate-400">Columns</p>
                            <p className="mt-1 text-2xl font-semibold text-white">{summary?.columns}</p>
                        </div>
                    </div>
                    <p className="mt-4 rounded-2xl border border-white/10 bg-slate-800/70 p-4 text-sm leading-7 text-slate-300">{summary?.summary}</p>
                </div>

                <div className="panel-card">
                    <div className="flex items-center gap-3">
                        <div className="rounded-2xl bg-cyan-400/10 p-3 text-cyan-300"><FaRobot /></div>
                        <div>
                            <h2 className="text-xl font-semibold text-white">Ask the AI analyst</h2>
                            <p className="text-sm text-slate-400">Get plain-English explanations from your dataset analysis.</p>
                        </div>
                    </div>

                    <textarea
                        className="mt-5 min-h-32 w-full rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none ring-0"
                        placeholder="Ask: What are the strongest sales trends in this dataset?"
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                    />

                    <button
                        onClick={handleAskAI}
                        disabled={aiLoading || !question.trim()}
                        className="mt-4 rounded-2xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {aiLoading ? <span className="inline-flex items-center gap-2"><FaSpinner className="animate-spin" />Thinking...</span> : "Ask AI"}
                    </button>

                    {response && (
                        <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4 text-sm leading-7 text-cyan-50">
                            <p className="font-semibold">AI response</p>
                            <p className="mt-2 text-cyan-100">{response.answer || response.report || "No response returned."}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}