// App.tsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Field from "./pages/Field";

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Field />} />
            </Routes>
        </Router>
    );
}
