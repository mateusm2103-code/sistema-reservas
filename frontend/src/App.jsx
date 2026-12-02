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

import RotaProtegida from "./routes/RotaProtegida";

import "./App.css";

function App() {
    return (
        <>
            <Navbar />

            <main className="container">
                <Routes>
                    <Route path="/" element={<Home />} />

                    <Route path="/ambientes" element={<Ambientes />} />

                    <Route path="/mesas" element={<Mesas />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/cadastro" element={<Cadastro />} />

                    <Route path="/reservas" element={
                        <RotaProtegida>
                            <Reservas />
                        </RotaProtegida>
                    } />

                    <Route path="/admin" element={
                        <RotaProtegida perfil="administrador">
                            <Admin />
                        </RotaProtegida>
                    } />

                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
        </>
    );
}

export default App;