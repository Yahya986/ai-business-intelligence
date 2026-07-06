import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import DashboardPage from "./pages/DashboardPage";
import UploadPage from "./pages/UploadPage";
import AIPage from "./pages/AIPage";
import DatasetsPage from "./pages/DatasetsPage";
import JobsPage from "./pages/JobsPage";
import AnalysisPage from "./pages/AnalysisPage";

export default function App() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route
                    path="/"
                    element={<Navigate to="/dashboard" replace />}
                />

                <Route
                    path="/dashboard"
                    element={<DashboardPage />}
                />

                <Route
                    path="/upload"
                    element={<UploadPage />}
                />

                <Route
                    path="/datasets"
                    element={<DatasetsPage />}
                />

                <Route
                    path="/analysis/:datasetId"
                    element={<AnalysisPage />}
                />

                <Route
                    path="/jobs"
                    element={<JobsPage />}
                />

                <Route
                    path="/ai"
                    element={<AIPage />}
                />
            </Route>
        </Routes>
    );
}