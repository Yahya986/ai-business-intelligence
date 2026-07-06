import {
    FaChartLine,
    FaUpload,
    FaRobot,
    FaDatabase,
    FaTasks,
    FaMagic
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

const navigation = [
    {
        title: "Dashboard",
        path: "/dashboard",
        icon: <FaChartLine />
    },
    {
        title: "Datasets",
        path: "/datasets",
        icon: <FaDatabase />
    },
    {
        title: "Upload",
        path: "/upload",
        icon: <FaUpload />
    },
    {
        title: "Jobs",
        path: "/jobs",
        icon: <FaTasks />
    },
    {
        title: "AI Assistant",
        path: "/ai",
        icon: <FaRobot />
    }
];

export default function Sidebar() {
    return (
        <aside className="hidden w-72 flex-col border-r border-white/10 bg-slate-950/90 lg:flex">
            <div className="border-b border-white/10 px-6 py-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-200">
                    <FaMagic />
                    AI BI Studio
                </div>

                <h1 className="text-2xl font-semibold tracking-tight text-white">
                    Business Intelligence
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                    Upload data, uncover insights, and let AI guide the next move.
                </p>
            </div>

            <nav className="flex-1 space-y-2 px-4 py-6">
                {navigation.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `sidebar-link ${isActive
                                ? "bg-cyan-500/15 text-white shadow-[0_10px_30px_rgba(34,211,238,0.12)]"
                                : ""}`
                        }
                    >
                        <span className="text-lg">{item.icon}</span>
                        <span>{item.title}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="m-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-4">
                <p className="text-sm font-semibold text-cyan-200">AI readiness</p>
                <p className="mt-1 text-sm text-slate-300">Your analytics assistant is online and ready for questions.</p>
            </div>
        </aside>
    );
}