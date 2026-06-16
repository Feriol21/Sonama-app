import { createContext, useState, useEffect, useContext } from 'react';
import API from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            const savedToken = localStorage.getItem('token');

            if (savedToken) {
                try {
                    const response = await API.get('/profil');
                    setUser(response.data.user);
                    setToken(savedToken);
                } catch (error) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    setUser(null);
                    setToken(null);
                }
            }

            setLoading(false);
        };

        checkAuth();
    }, []);

    const inscription = async (data) => {
        const response = await API.post('/inscription', data);

        const { token, user } = response.data;

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        setToken(token);
        setUser(user);

        return response.data;
    };

    const connexion = async (data) => {
        const response = await API.post('/connexion', data);

        const { token, user } = response.data;

        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));

        setToken(token);
        setUser(user);

        return response.data;
    };

    const updateUser = async () => {
        try {
            const response = await API.get('/profil');
            const updatedUser = response.data.user;

            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));
        } catch (error) {
            console.log('Erreur mise a jour user');
        }
    };

    const deconnexion = async () => {
        try {
            await API.post('/deconnexion');
        } catch (error) {}

        localStorage.removeItem('token');
        localStorage.removeItem('user');

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                inscription,
                connexion,
                deconnexion,
                updateUser,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};

export default AuthContext;