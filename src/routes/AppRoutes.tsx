import { Routes, Route } from "react-router-dom";

import Login from "../pages/Login/Login";
import Dashboard from "../pages/Dashboard/Dashboard";
import CreateTest from "../pages/CreateTest/CreateTest";

import AddQuestions from "../pages/AddQuestions/AddQuestions";
import PreviewPublish from "../pages/PreviewPublish/PreviewPublish";

import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Login />} />

            <Route 
                path="/dashboard" 
                element={
                    <ProtectedRoute>
                        <Dashboard />
                    </ProtectedRoute>
                } 
            />

            <Route
                path="/tests/create"
                element={
                <ProtectedRoute>
                    <CreateTest />
                </ProtectedRoute>
                }
            />

            <Route
                path="/tests/:id/questions"
                element={
                <ProtectedRoute>
                    <AddQuestions />
                </ProtectedRoute>
                }
            />

            <Route
                path="/tests/:id/preview"
                element={
                <ProtectedRoute>
                    <PreviewPublish />
                </ProtectedRoute>
                }
            />
        </Routes>
    );
};

export default AppRoutes;

