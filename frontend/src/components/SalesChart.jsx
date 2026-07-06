import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip
} from "recharts";

export default function SalesChart({ data }) {
    return (
        <div className="panel-card h-[430px]">
            <div className="mb-6">
                <h2 className="text-xl font-semibold text-white">Sales by Region</h2>
                <p className="mt-1 text-sm text-slate-400">Compared against the most recent dataset</p>
            </div>

            <ResponsiveContainer width="100%" height="85%">
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="region" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                    <YAxis tick={{ fill: "#94a3b8", fontSize: 12 }} />
                    <Tooltip contentStyle={{ backgroundColor: "#020617", border: "1px solid #1e293b", borderRadius: 12 }} />
                    <Bar dataKey="sales" fill="#22d3ee" radius={[8, 8, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}