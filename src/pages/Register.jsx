import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import image from '../assets/react.svg'; // Menggunakan aset yang sama dengan login bang

export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        password: '',
        phoneNumber: ''
    });
    const [pesan, setPesan] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            setPesan('');
            setIsSuccess(false);

            // Tembak API register backend
            const res = await axios.post('http://localhost:3000/register', formData);

            setIsSuccess(true);
            setPesan(`✅ Register Berhasil sebagai ${res.data.data.role || 'User'}! Silakan Login.`);
            setFormData({ name: '', username: '', password: '', phoneNumber: '' });

            // Otomatis arahkan ke halaman login setelah 2 detik biar user ga bingung
            setTimeout(() => {
                navigate('/login');
            }, 2300);

        } catch (error) {
            const errorMsg = error.response?.data?.message || 'Terjadi kesalahan sistem';
            setPesan(`🚨 Gagal: ${errorMsg}`);
        }
    };

    return (
        <>
            <div className='py-12'></div>
            <div className="w-full min-h-screen flex py-5 font-sans">

                {/* 1. SISI KIRI: GAMBAR/ILUSTRASI (Makan Full Setengah Layar) */}
                {/* Otomatis tersembunyi di layar HP kecil biar tetap responsif */}
                <div className="hidden lg:flex lg:w-1/2 min-h-screen bg-slate-900 relative">
                    <img
                        src={image}
                        alt="Register Ilustrasi"
                        className="w-full h-full object-cover opacity-60"
                    />
                    {/* Overlay gradasi merah maroon-slate khas ISC */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-950/90 via-slate-900/80 to-transparent flex flex-col justify-between p-16 text-white">
                        {/* Logo/Nama Brand */}
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center font-bold font-serif shadow-lg shadow-rose-600/30">I</div>
                            <span className="text-xl font-serif font-black tracking-widest">ISC ARENA</span>
                        </div>

                        {/* Teks Promosi */}
                        <div className="max-w-md">
                            <h3 className="text-4xl font-serif font-bold tracking-wide leading-tight text-white drop-shadow-md">
                                Gabung Sekarang, Mulai Mainkan Gayamu!
                            </h3>
                            <p className="text-sm text-gray-300 mt-4 font-medium tracking-wide leading-relaxed">
                                Dapatkan akses penuh untuk booking lapangan futsal, badminton, dan basket. Catat riwayat pesananmu dan nikmati kemudahan transaksi dalam satu akun terintegrasi.
                            </p>
                        </div>
                    </div>
                </div>

                {/* 2. SISI KANAN: FORM REGISTRASI (Makan Full Setengah Layar Sisanya) */}
                <div className="w-full lg:w-1/2 min-h-screen flex items-center justify-center bg-gray-50 p-8 sm:p-16 lg:p-24 overflow-y-auto">
                    <div className="w-full max-w-md my-auto">

                        {/* Header Judul */}
                        <div className="mb-8 text-left">
                            <h2 className="text-4xl font-black text-gray-900 tracking-tight">Sign Up</h2>
                            <p className="text-sm text-gray-500 mt-2 font-medium">Buat akun barumu untuk mulai memesan jadwal lapangan olahraga.</p>
                        </div>

                        {/* Alert Message Box (Sukses / Gagal) */}
                        {pesan && (
                            <div className={`mb-6 p-4 border-l-4 rounded-r-xl text-sm font-semibold transition-all ${isSuccess
                                    ? 'bg-green-50 border-green-600 text-green-700'
                                    : 'bg-red-50 border-red-600 text-red-700 animate-pulse'
                                }`}>
                                {pesan}
                            </div>
                        )}

                        <form onSubmit={handleRegister} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Nama Lengkap</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Masukkan nama lengkap Anda"
                                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 text-gray-900 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:border-transparent focus:bg-white transition duration-200 font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Username</label>
                                <input
                                    type="text"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                    placeholder="Buat username unik"
                                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 text-gray-900 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:border-transparent focus:bg-white transition duration-200 font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    placeholder="••••••••"
                                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 text-gray-900 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:border-transparent focus:bg-white transition duration-200 font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-700 uppercase tracking-widest mb-2">No. Handphone</label>
                                <input
                                    type="text"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    placeholder="Contoh: 081234567xx"
                                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 text-gray-900 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-800 focus:border-transparent focus:bg-white transition duration-200 font-medium"
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full py-4 px-6 bg-rose-800 hover:bg-rose-900 text-white font-bold rounded-xl shadow-lg shadow-rose-900/20 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 transform active:scale-[0.99] transition duration-150 tracking-wide mt-6"
                            >
                                Daftar Sekarang
                            </button>
                        </form>

                        <p className="text-center text-sm text-gray-500 mt-6 font-medium">
                            Sudah punya akun?{' '}
                            <Link to="/login" className="text-rose-800 font-bold hover:underline">
                                Sign In disini
                            </Link>
                        </p>
                    </div>
                </div>

            </div>
        </>
    );
}