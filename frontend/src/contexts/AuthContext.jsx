import {
    createContext,
    useContext,
    useState,
    useEffect
} from "react";

import { useQueryClient } from "@tanstack/react-query";

import {
    realizarLogin,
    buscarPerfil
} from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const queryClient = useQueryClient();

    const [usuario, setUsuario] = useState(null);

    const [token, setToken] = useState(
        sessionStorage.getItem("token")
    );

    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        let ativo = true;

        async function verificarUsuario() {
            try {
                if (token) {
                    const dados = await buscarPerfil(token);

                    if (ativo) {
                        setUsuario(dados);
                    }
                }
            } catch {
                if (ativo) {
                    sessionStorage.removeItem("token");
                    setToken(null);
                    setUsuario(null);
                    queryClient.clear();
                }
            } finally {
                if (ativo) {
                    setCarregando(false);
                }
            }
        }

        verificarUsuario();

        return () => {
            ativo = false;
        };
    }, [token, queryClient]);

    async function entrar(email, senha) {
        const dados = await realizarLogin({ email, senha });

        queryClient.clear();

        sessionStorage.setItem("token", dados.token);

        setToken(dados.token);
        setUsuario(dados.usuario);
        setCarregando(false);

        return dados.usuario;
    }

    function sair() {
        sessionStorage.removeItem("token");

        setToken(null);
        setUsuario(null);

        queryClient.clear();
    }

    return (
        <AuthContext.Provider value={{
            usuario,
            token,
            carregando,
            entrar,
            sair
        }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}