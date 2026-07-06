import { useState } from "react";
import { FaCloudUploadAlt, FaCheckCircle, FaFileAlt } from "react-icons/fa";
import api from "../api/api";

export default function UploadPage() {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    async function handleUpload() {
        if (!file) {
            setError("Choose a CSV or Excel file first.");
            return;
        }

        setUploading(true);
        setError(null);

        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await api.post("/upload", formData, {
                headers: {
                    "Content-Type": "multipart/form-data"
                }
            });

            setResult(res.data);
        } catch (err) {
            console.error(err);
            setError("Upload failed. Please verify the backend is running.");
        }

        setUploading(false);
    }

    return (
        <div className="mx-auto flex max-w-5xl flex-col gap-6">
            <div className="glass-panel p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Upload workspace</p>
                <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Bring your dataset into the intelligence studio</h1>
                <p className="mt-3 max-w-2xl text-slate-400">Upload CSV, XLS, or XLSX files to start automated analytics and AI-powered insight generation.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="panel-card">
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-3xl border border-dashed border-cyan-400/30 bg-slate-800/60 px-6 py-16 text-center transition hover:border-cyan-300 hover:bg-slate-800">
                        <FaCloudUploadAlt size={42} className="mb-4 text-cyan-300" />
                        <span className="text-lg font-semibold text-white">Drop your file here</span>
                        <span className="mt-2 text-sm text-slate-400">Supports CSV, XLS, and XLSX files</span>
                        <input
                            type="file"
                            accept=".csv,.xls,.xlsx"
                            onChange={(e) => setFile(e.target.files[0])}
                            className="hidden"
                        />
                    </label>

                    {file && (
                        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                            <FaFileAlt />
                            <span>{file.name}</span>
                        </div>
                    )}

                    <button
                        onClick={handleUpload}
                        disabled={uploading}
                        className="mt-6 rounded-2xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {uploading ? "Uploading..." : "Analyze dataset"}
                    </button>

                    {error && <p className="mt-4 text-sm text-rose-300">{error}</p>}
                </div>

                <div className="panel-card">
                    <h2 className="text-xl font-semibold text-white">What happens next</h2>
                    <ul className="mt-4 space-y-3 text-sm text-slate-400">
                        <li className="flex gap-3"><FaCheckCircle className="mt-0.5 text-cyan-300" />Your file is stored and validated.</li>
                        <li className="flex gap-3"><FaCheckCircle className="mt-0.5 text-cyan-300" />A pipeline job runs analytics and model prep.</li>
                        <li className="flex gap-3"><FaCheckCircle className="mt-0.5 text-cyan-300" />The AI assistant becomes available for guided questions.</li>
                    </ul>
                </div>
            </div>

            {result && (
                <div className="panel-card">
                    <h2 className="text-xl font-semibold text-white">Upload complete</h2>
                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                            <p className="text-sm text-slate-400">Dataset ID</p>
                            <p className="mt-1 text-lg font-semibold text-white">{result.data?.dataset_id || result.dataset_id}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                            <p className="text-sm text-slate-400">Filename</p>
                            <p className="mt-1 text-lg font-semibold text-white">{result.data?.filename || result.filename}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                            <p className="text-sm text-slate-400">Rows</p>
                            <p className="mt-1 text-lg font-semibold text-white">{result.data?.rows || result.rows}</p>
                        </div>
                        <div className="rounded-2xl border border-white/10 bg-slate-800/70 p-4">
                            <p className="text-sm text-slate-400">Columns</p>
                            <p className="mt-1 text-lg font-semibold text-white">{result.data?.columns || result.columns}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}