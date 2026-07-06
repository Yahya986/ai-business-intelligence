import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

export default function Topbar() {
    return (
        <header className="border-b border-white/10 bg-slate-950/70 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-300">
                        Intelligence workspace
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold text-white">
                        AI Business Intelligence Platform
                    </h2>
                </div>

                <div className="flex items-center gap-3">
                    <label className="flex items-center gap-2 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-2 text-sm text-slate-400">
                        <FaSearch />
                        <input
                            className="w-40 bg-transparent outline-none sm:w-56"
                            placeholder="Search insights"
                            aria-label="Search insights"
                        />
                    </label>

                    <button className="relative rounded-2xl border border-white/10 bg-slate-900/70 p-3 text-slate-200">
                        <FaBell />
                        <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500" />
                    </button>

                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-900/70 px-3 py-2">
                        <FaUserCircle size={28} className="text-cyan-300" />
                        <div>
                            <p className="text-sm font-medium text-white">Analyst</p>
                            <p className="text-xs text-slate-400">Premium workspace</p>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}