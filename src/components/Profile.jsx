import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Profile() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            const token = localStorage.getItem("token");
            if (!token) return window.location.href = "/login";

            try {
                const response = await axios.get("http://localhost:3000/profile", {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(response.data);
            } catch (error) {
                console.error("Gagal ambil profil:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (loading) return <div className="text-center py-10">Memuat profil...</div>;

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
            <h2 className="text-2xl font-bold mb-4">Profil Saya</h2>
            {user ? (
                <div className="space-y-3">
                    <p><strong>Nama:</strong> {user.name}</p>
                    <p><strong>Username:</strong> {user.username}</p>
                    <p><strong>Phone Number:</strong> {user.phoneNumber}</p>
                    <button 
                        onClick={() => { localStorage.removeItem("token"); window.location.href = "/login"; }}
                        className="mt-4 w-full bg-red-800 text-white py-2 rounded"
                    >
                        Logout
                    </button>
                </div>
            ) : (
                <p>Profil tidak ditemukan.</p>
            )}
        </div>
    );
}