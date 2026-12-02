import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Ambientes from "./pages/Ambientes";
import Mesas from "./pages/Mesas";
import Reservas from "./pages/Reservas";
import Login from "./pages/Login";
import Cadastro from "./pages/Cadastro";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
    return (
        <div>
            <Navbar />

            <main className="container">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/ambientes" element={<Ambientes />} />
                    <Route path="/mesas" element={<Mesas />} />
                    <Route path="/reservas" element={<Reservas />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/cadastro" element={<Cadastro />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;