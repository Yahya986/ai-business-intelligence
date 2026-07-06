import { Link } from "react-router-dom";

export default function DatasetTable({ datasets }) {
    return (
        <div className="panel-card">
            <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold text-white">Available datasets</h2>
                    <p className="mt-1 text-sm text-slate-400">Review recent uploads and jump into analysis.</p>
                </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-white/10">
                <table className="min-w-full divide-y divide-white/10 text-sm">
                    <thead className="bg-slate-800/70 text-left text-slate-300">
                        <tr>
                            <th className="px-4 py-3 font-medium">ID</th>
                            <th className="px-4 py-3 font-medium">Filename</th>
                            <th className="px-4 py-3 font-medium">Rows</th>
                            <th className="px-4 py-3 font-medium">Columns</th>
                            <th className="px-4 py-3 font-medium">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 bg-slate-950/40">
                        {datasets.map((dataset) => (
                            <tr key={dataset.id} className="hover:bg-white/5">
                                <td className="px-4 py-4 text-slate-300">{dataset.id}</td>
                                <td className="px-4 py-4 font-medium text-white">{dataset.filename}</td>
                                <td className="px-4 py-4 text-slate-300">{dataset.rows_count}</td>
                                <td className="px-4 py-4 text-slate-300">{dataset.columns_count}</td>
                                <td className="px-4 py-4">
                                    <Link to={`/analysis/${dataset.id}`} className="text-cyan-300 transition hover:text-cyan-200">
                                        Open analysis
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}