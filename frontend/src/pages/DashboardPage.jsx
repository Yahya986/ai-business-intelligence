import { useEffect, useState } from "react";

import { getDatasets } from "../api/datasets";
import { getDashboard } from "../api/dashboard";

import KPICard from "../components/KPICard";
import SalesChart from "../components/SalesChart";
import DatasetTable from "../components/DatasetTable";

export default function DashboardPage() {
    const [datasets, setDatasets] = useState([]);
    const [dashboard, setDashboard] = useState(null);

    useEffect(() => {
        loadDashboard();
    }, []);

    async function loadDashboard() {
        try {
            const datasetsResponse = await getDatasets();
            const datasetList = datasetsResponse.data;

            setDatasets(datasetList);

            if (datasetList.length === 0) return;

            const dashboardResponse = await getDashboard(datasetList[0].id);
            setDashboard(dashboardResponse.data);
        } catch (error) {
            console.error(error);
            setDashboard({
                kpis: {
                    total_sales: 0,
                    total_profit: 0,
                    total_orders: 0,
                    customers: 0,
                    products: 0
                },
                sales_by_region: {}
            });
        }
    }

    if (!dashboard) {
        return (
            <div className="panel-card mx-auto max-w-3xl text-center">
                <p className="text-lg text-slate-300">Loading executive dashboard...</p>
            </div>
        );
    }

    const chartData = Object.entries(dashboard.sales_by_region || {}).map(([region, sales]) => ({
        region,
        sales
    }));

    return (
        <div className="space-y-8">
            <div className="glass-panel overflow-hidden p-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">Executive command center</p>
                        <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Live business intelligence at a glance</h1>
                        <p className="mt-3 max-w-2xl text-slate-400">Monitor core performance, inspect recent uploads, and move from insight to action in seconds.</p>
                    </div>
                    <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-sm text-cyan-100">
                        {datasets.length > 0 ? `${datasets.length} active datasets` : "No datasets yet"}
                    </div>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
                <KPICard title="Sales" value={dashboard.kpis.total_sales} color="bg-cyan-500" />
                <KPICard title="Profit" value={dashboard.kpis.total_profit} color="bg-emerald-500" />
                <KPICard title="Orders" value={dashboard.kpis.total_orders} color="bg-violet-500" />
                <KPICard title="Customers" value={dashboard.kpis.customers} color="bg-amber-500" />
                <KPICard title="Products" value={dashboard.kpis.products} color="bg-pink-500" />
            </div>

            <SalesChart data={chartData} />
            <DatasetTable datasets={datasets} />
        </div>
    );
}