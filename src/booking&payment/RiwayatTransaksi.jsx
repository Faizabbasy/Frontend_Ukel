import { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function RiwayatTransaksi() {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();
    const [riwayat, setRiwayat] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');

    useEffect(() => {
        const fetchRiwayat = async () => {
            try {
                setLoading(true);

                const response = await axios.get('http://localhost:3000/bookings');
                console.log("1. Respon mentah backend:", response.data);

                const rawData = response.data?.data || response.data;

                if (Array.isArray(rawData)) {
                    console.log("2. Total data masuk sebelum filter:", rawData.length);
                    console.log("3. ID User yang sedang login:", user?.id);

                    const dataUser = rawData.filter(item => {
                        const bookingUserId = item.user_id || item.userId;

                        if (!user?.id) return true;

                        return Number(bookingUserId) === Number(user.id);
                    });

                    console.log("4. Total data setelah filter:", dataUser.length);
                    setRiwayat(dataUser.sort((a, b) => b.id - a.id));
                } else {
                    console.error("Data dari backend bukan berupa Array list!");
                }

            } catch (error) {
                console.error(" Error Network / API:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchRiwayat();
    }, [user]);

    if (!user) {
        return (
            <div className="p-10 text-center font-sans">
                <p className="text-red-500 font-semibold">Abang belum login atau sesi telah berakhir.</p>
                <button onClick={() => navigate('/login')} className="mt-4 px-4 py-2 bg-rose-800 text-white rounded-xl text-sm font-bold">
                    Ke Halaman Login
                </button>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-gray-50 py-10 px-4 md:px-8 font-sans">
            <div className="max-w-4xl mx-auto">

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-5 mb-6 border-gray-200">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-950">Riwayat Booking</h1>
                    </div>
                    <button
                        onClick={() => navigate('/category')}
                        className="mt-4 md:mt-0 px-5 py-2.5 bg-rose-800 text-white rounded-xl text-sm font-bold shadow-md hover:bg-rose-900 transition"
                    >
                        + Sewa Lapangan Lagi
                    </button>
                </div>

                {errorMsg && (
                    <div className="mb-4 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-medium rounded-r-xl">
                        {errorMsg}
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-20 text-gray-400 font-medium animate-pulse">Sedang memuat data riwayat...</div>
                ) : riwayat.length === 0 ? (
                    <div className="text-center py-24 bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                        <p className="text-gray-400 font-medium text-lg">Abang belum pernah melakukan booking lapangan.</p>
                        <button onClick={() => navigate('/category')} className="mt-4 text-sm font-bold text-rose-800 hover:underline">Mulai Booking Sekarang &rarr;</button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {riwayat.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <span className="text-xs font-bold text-gray-400 tracking-wide">#TRX-{item.id}</span>
                                        <span className={`text-[10px] uppercase font-black px-2.5 py-1 rounded-full border ${item.status === 'paid' || item.status === 'success'
                                            ? 'bg-green-50 text-green-700 border-green-200'
                                            : item.status === 'pending'
                                                ? 'bg-amber-50 text-amber-600 border-amber-200'
                                                : 'bg-red-50 text-red-600 border-red-200'
                                            }`}>
                                            {item.status}
                                        </span>
                                    </div>
                                    <h3 className="text-base font-bold text-gray-900">Lapangan ID #{item.court_id}</h3>
                                    <p className="text-xs text-gray-500 font-medium">Tanggal: <span className="text-gray-800">{item.booking_date}</span> | Jam: <span className="text-gray-800">{item.start_time} - {item.end_time}</span></p>
                                    <p className="text-xs text-gray-400 capitalize font-medium">Tipe : <span className="font-semibold text-gray-600">{item.booking_type}</span></p>
                                </div>

                                <div className="text-left md:text-right border-t md:border-t-0 pt-3 md:pt-0">
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Bayar</p>
                                    <p className="text-lg font-black text-rose-950">Rp {Number(item.total_price || 0).toLocaleString('id-ID')}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}