export default function KPICard({
    title,
    value,
    color = "bg-cyan-500"
}) {
    const formattedValue =
        typeof value === "number"
            ? value.toLocaleString()
            : value;

    return (
        <div className="panel-card">
            <div className="flex items-start justify-between gap-4">
                <div>
                    <p className="text-sm text-slate-400">{title}</p>
                    <h3 className="mt-3 text-3xl font-semibold text-white">{formattedValue}</h3>
                </div>
                <div className={`h-12 w-2 rounded-full ${color}`} />
            </div>
        </div>
    );
}