import { createContext, useState, useEffect } from 'react';

// 1. Membuat Context sebagai wadah data global
export const AuthContext = createContext();

// 2. Membuat Provider sebagai penyedia data ke seluruh komponen aplikasi
export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const [loading, setLoading] = useState(true); // Mencegah glitch redirect sebelum data selesai dibaca

    useEffect(() => {
        // Ambil data user yang tersimpan di memori browser (localStorage)
        const savedUser = localStorage.getItem('user');
        
        if (savedUser && token) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, [token]);

    // Fungsi ini akan dipanggil oleh halaman Login.jsx saat login berhasil
    const login = (userData, userToken) => {
        setUser(userData);
        setToken(userToken);
        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData)); // Mengubah objek user menjadi teks string agar bisa disimpan
    };

    // Fungsi untuk menghapus sesi login (Logout)
    const logout = () => {
        setUser(null);
        setToken('');
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    return (
        <AuthContext.Provider value={{ user, token, login, logout, loading }}>
            {/* Jika masih loading membaca localStorage, jangan tampilkan halaman dulu agar rute tidak salah lempar */}
            {!loading && children}
        </AuthContext.Provider>
    );
}