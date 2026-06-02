import { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import image from '../assets/react.svg';

export default function Login() {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            setErrorMsg('');
            const response = await axios.post('http://localhost:3000/login', { username, password });
            const data = response.data.data;

            // Simpan ke Context Global
            login(data.data, data.token);
            if (data.data.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate('/');
            }
        } catch (error) {
            const pesan = error.response?.data?.message || 'Username atau Password salah!';
            setErrorMsg(`Error: ${pesan}`);
        }
    };

    return (
        <>
            <div className='py-12'></div>
            <div className="w-full min-h-screen flex py-4 bg-white font-sans">

                <div className="hidden lg:flex lg:w-1/2 min-h-screen bg-slate-900 relative">
                    <img
                        src={image}
                        alt="Login Ilustrasi"
                        className="w-full h-full object-cover opacity-60"
                    />
                    {/* Efek gradasi warna gelap estetis ciri khas ISC */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-950/90 via-slate-900/80 to-transparent flex flex-col justify-between p-16 text-white">
                        {/* Logo/Nama Brand Atas */}
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center font-bold font-serif shadow-lg shadow-rose-600/30">I</div>
                            <span className="text-xl font-serif font-black tracking-widest">ISC ARENA</span>
                        </div>

                        {/* Teks Penutup Sisi Bawah */}
                        <div className="max-w-md">
                            <h3 className="text-4xl font-serif font-bold tracking-wide leading-tight text-white drop-shadow-md">
                                Tempat Terbaik Booking Lapangan Olahraga.
                            </h3>
                            <p className="text-sm text-gray-300 mt-4 font-medium tracking-wide leading-relaxed">
                                Nikmati kemudahan memesan jadwal tanding, kelola pembayaran kasir, hingga pantau ketersediaan slot lapangan futsal, basket, dan badminton dalam satu ketukan jari.
                            </p>
                        </div>
                    </div>
                </div>

                {/* 2. SISI KANAN: FORM LOGIN (Makan Full Setengah Layar Sisanya) */}
                <div className="w-full lg:w-1/2 min-h-screen flex items-center justify-center bg-white p-8 sm:p-16 lg:p-24">
                    <div className="w-full max-w-md">

                        {/* Header Judul */}
                        <div className="mb-10 text-left">
                            <h2 className="text-4xl font-black text-gray-900 tracking-tight">Sign In</h2>
                            <p className="text-sm text-gray-500 mt-2 font-medium">Selamat datang kembali! Silakan masukkan akun Anda yang terdaftar.</p>
                        </div>

                        {/* Alert Message Error */}
                        {errorMsg && (
                            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-600 rounded-r-xl text-sm text-red-700 font-semibold animate-pulse">
                                🚨 {errorMsg}
                            </div>
                        )}

                        {/* Form Input */}
                        <form onSubmit={handleLogin} className="space-y-6">
                            {/* Input Username */}
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2.5">Username</label>
                                <input
                                    type="text"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    placeholder="Masukkan username Anda"
                                    className="w-full px-5 py-4 rounded-xl border border-gray-200 text-gray-900 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:border-transparent focus:bg-white transition duration-200 font-medium"
                                />
                            </div>

                            {/* Input Password */}
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2.5">Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    placeholder="••••••••"
                                    className="w-full px-5 py-4 rounded-xl border border-gray-200 text-gray-900 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:border-transparent focus:bg-white transition duration-200 font-medium"
                                />
                            </div>

                            {/* Tombol Masuk Utama */}
                            <button
                                type="submit"
                                className="w-full py-4 px-6 bg-rose-800 hover:bg-rose-900 text-white font-bold rounded-xl shadow-lg shadow-rose-900/20 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transform active:scale-[0.99] transition duration-150 tracking-wide mt-4"
                            >
                                Masuk Aplikasi
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </>
    );
}