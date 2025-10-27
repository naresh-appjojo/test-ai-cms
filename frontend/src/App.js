import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import axios from "axios";
import Dashboard from "@/pages/Dashboard";
import DramaManagement from "@/pages/DramaManagement";
import DramaUpload from "@/pages/DramaUpload";
import Categories from "@/pages/Categories";
import Layout from "@/components/Layout";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Seed database on startup
const seedDatabase = async () => {
  try {
    await axios.post(`${API}/seed`);
  } catch (e) {
    console.error("Error seeding database:", e);
  }
};

function App() {
  useEffect(() => {
    seedDatabase();
  }, []);

  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="dramas" element={<DramaManagement />} />
            <Route path="dramas/upload" element={<DramaUpload />} />
            <Route path="categories" element={<Categories />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;