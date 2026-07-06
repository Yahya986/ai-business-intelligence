import { useState } from "react";
import { deleteJob, resetJobs } from "../api/jobs";
import useJobs from "../hooks/useJobs";

export default function JobsPage() {
    const { jobs, loading, error, refetch } = useJobs();
    const [busyId, setBusyId] = useState(null);

    async function handleDelete(jobId) {
        setBusyId(jobId);
        await deleteJob(jobId);
        await refetch();
        setBusyId(null);
    }

    async function handleReset() {
        await resetJobs();
        await refetch();
    }

    if (loading) {
        return <div className="panel-card text-slate-300">Loading jobs...</div>;
    }

    if (error) {
        return <div className="panel-card text-rose-300">Failed to load jobs.</div>;
    }

    return (
        <div className="space-y-6">
            <div className="glass-panel p-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Job monitor</p>
                        <h1 className="mt-2 text-3xl font-semibold text-white">Pipeline status and activity</h1>
                        <p className="mt-3 text-slate-400">Follow every upload and analysis run from one central view.</p>
                    </div>
                    <button onClick={handleReset} className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/20">
                        Reset jobs
                    </button>
                </div>
            </div>

            <div className="panel-card">
                <div className="space-y-3">
                    {jobs.map((job) => (
                        <div key={job.id} className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                <div>
                                    <p className="text-lg font-semibold text-white">Job #{job.id}</p>
                                    <p className="text-sm text-slate-400">Dataset ID: {job.dataset_id}</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200">{job.status}</div>
                                    <button onClick={() => handleDelete(job.id)} disabled={busyId === job.id} className="rounded-2xl border border-rose-400/30 px-3 py-2 text-sm font-semibold text-rose-200 transition hover:bg-rose-500/10 disabled:opacity-60">
                                        {busyId === job.id ? "Deleting..." : "Delete"}
                                    </button>
                                </div>
                            </div>
                            <div className="mt-3 h-2 rounded-full bg-slate-700">
                                <div className="h-2 rounded-full bg-cyan-400" style={{ width: `${job.progress || 0}%` }} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}