import { useState } from "react";
import { Link } from "react-router-dom";
import { deleteDataset, resetDatasets } from "../api/datasets";
import useDatasets from "../hooks/useDatasets";

export default function DatasetsPage() {
    const { datasets, loading, error, refetch } = useDatasets();
    const [busyId, setBusyId] = useState(null);

    async function handleDelete(datasetId) {
        setBusyId(datasetId);
        await deleteDataset(datasetId);
        await refetch();
        setBusyId(null);
    }

    async function handleReset() {
        await resetDatasets();
        await refetch();
    }

    if (loading) {
        return <div className="panel-card text-slate-300">Loading datasets...</div>;
    }

    if (error) {
        return <div className="panel-card text-rose-300">Failed to load datasets.</div>;
    }

    return (
        <div className="space-y-6">
            <div className="glass-panel p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Dataset library</p>
                        <h1 className="mt-2 text-3xl font-semibold text-white">Your uploaded business data</h1>
                        <p className="mt-3 text-slate-400">Browse all available datasets, inspect schema details, and continue analysis.</p>
                    </div>
                    <button onClick={handleReset} className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/20">
                        Reset datasets
                    </button>
                </div>
            </div>

            <div className="panel-card">
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {datasets.map((dataset) => (
                        <div key={dataset.id} className="rounded-2xl border border-white/10 bg-slate-800/70 p-5 transition hover:border-cyan-400/40 hover:bg-slate-800">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-semibold text-white">{dataset.filename}</h2>
                                <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200">#{dataset.id}</span>
                            </div>
                            <div className="mt-4 space-y-2 text-sm text-slate-400">
                                <p>Rows: {dataset.rows_count}</p>
                                <p>Columns: {dataset.columns_count}</p>
                                <p>Uploaded: {dataset.uploaded_at || "Recent upload"}</p>
                            </div>
                            <div className="mt-5 flex gap-2">
                                <Link to={`/analysis/${dataset.id}`} className="flex-1 rounded-2xl bg-cyan-500 px-3 py-2 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-400">
                                    Open
                                </Link>
                                <button onClick={() => handleDelete(dataset.id)} disabled={busyId === dataset.id} className="rounded-2xl border border-rose-400/30 px-3 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/10 disabled:opacity-60">
                                    {busyId === dataset.id ? "Deleting..." : "Delete"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}