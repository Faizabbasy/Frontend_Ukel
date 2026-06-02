import { useState, useEffect } from 'react';
import axios from 'axios';
import { FaTimes, FaShoppingBag } from 'react-icons/fa';
import { Link, useParams } from 'react-router-dom';

export default function Courts() {
    const { id } = useParams(); 
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sort, setSort] = useState("asc"); 
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [selectedCourt, setSelectedCourt] = useState(null);
    const [selectedTime, setSelectedTime] = useState("");

    const timeSlots = [
        "10:00 - 12:00", "12:00 - 14:00", "14:00 - 16:00", "16:00 - 18:00",
        "18:00 - 20:00", "20:00 - 22:00"
    ];

    useEffect(() => {
        const getData = async () => {
            try {
                setLoading(true);
                const response = await axios.get('http://localhost:3000/courts');

                let allCourts = [];
                if (response.data && response.data.data) {
                    allCourts = response.data.data;
                } else {
                    allCourts = response.data;
                }

                // Filter data berdasarkan category_id
                const filteredData = allCourts.filter(
                    (court) => Number(court.category_id) === Number(id)
                );

                setData(filteredData);
                setLoading(false);
            } catch (error) {
                console.error('Error:', error);
                setData([]);
                setLoading(false);
            }
        };

        if (id) getData();
    }, [id]);

    const handleTimeSelect = (court, time) => {
        if (court.status !== 'available') return;
        setSelectedCourt(court);
        setSelectedTime(time);
        setIsSidebarOpen(true);
    };

    // Kita buat array baru [...data] agar React mendeteksi perubahan state dan men-trigger re-render
    const sortedData = [...data].sort((a, b) => {
        return sort === "asc" 
            ? Number(a.price) - Number(b.price)  // Murah -> Mahal
            : Number(b.price) - Number(a.price); // Mahal -> Murah
    });

    if (loading) {
        return <div className="text-center py-20 font-semibold text-gray-500">Memuat data lapangan...</div>;
    }

    return (
        <div className="w-full min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4 md:px-8 relative overflow-x-hidden">
            
            {/* WADAH FILTER / SORT DROPDOWN (Dirapikan letaknya biar gak numpuk) */}
            <div className="w-full max-w-6xl flex justify-end mb-4">
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold text-gray-500">Urutkan Harga:</label>
                    <select 
                        value={sort} 
                        onChange={(e) => setSort(e.target.value)} 
                        className='rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm outline-none focus:border-indigo-500'
                    >
                        <option value="asc">Harga: Rendah ke Tinggi</option>
                        <option value="desc">Harga: Tinggi ke Rendah </option>
                    </select>
                </div>
            </div>

            <div className={`w-full max-w-6xl flex flex-col gap-6 transition-all duration-300 ${isSidebarOpen ? 'mr-[380px] lg:max-w-[calc(100%-400px)]' : ''}`}>
                <div className="flex items-center gap-4 mb-2">
                    <Link to="/category" className="text-sm text-indigo-600 hover:underline">← Kembali ke Kategori</Link>
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Daftar Lapangan Tersedia</h1>

                {sortedData.length === 0 ? (
                    <div className="text-center py-12 bg-white rounded-xl border border-gray-100 text-gray-400">
                        Belum ada lapangan yang terdaftar untuk kategori ini. 
                    </div>
                ) : (
                    sortedData.map((court) => (
                        <div
                            key={court.id}
                            className="w-full bg-white rounded-xl p-6 flex flex-col lg:flex-row gap-8 shadow-sm relative border border-gray-100"
                        >
                            <div className="absolute top-4 left-4 z-10">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${court.status === 'available' ? 'bg-green-100 text-green-700' :
                                        court.status === 'maintenance' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-red-100 text-red-700'
                                    }`}>
                                    {court.status}
                                </span>
                            </div>

                            <div className="w-full lg:w-[25%] flex flex-col gap-3">
                                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-sm">
                                    <img
                                        src={court.image}
                                        alt={court.nameCourt}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900 mt-1">{court.nameCourt}</h3>
                                    <p className="text-xs text-gray-400 font-medium mt-0.5">ID Kategori: #{court.category_id}</p>
                                    <p className="text-sm font-extrabold text-[#8A051C] mt-2">
                                        Rp {Number(court.price).toLocaleString('id-ID')} <span className="text-xs text-gray-400 font-normal">/ 2jam</span>
                                    </p>
                                </div>
                            </div>

                            <div className="w-full lg:w-[75%] border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-6">
                                <p className="text-sm font-semibold text-gray-700 mb-3">Pilih Jam Sewa (Durasi 120 Menit):</p>

                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                    {timeSlots.map((time, id) => {
                                        const isCurrentSelection = selectedCourt?.id === court.id && selectedTime === time;

                                        return (
                                            <button
                                                key={id}
                                                disabled={court.status !== 'available'}
                                                onClick={() => handleTimeSelect(court, time)}
                                                className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition ${court.status !== 'available'
                                                        ? 'bg-gray-100 border-transparent text-gray-400 cursor-not-allowed'
                                                        : isCurrentSelection
                                                            ? 'bg-[#8A051C] border-[#8A051C] text-white shadow-md scale-[1.02]'
                                                            : 'bg-white border-gray-200 hover:border-gray-400 text-gray-900 shadow-sm'
                                                    }`}
                                            >
                                                <span className={`text-[9px] font-medium uppercase tracking-wider ${isCurrentSelection ? 'text-red-200' : 'text-gray-400'}`}>
                                                    120 Menit
                                                </span>
                                                <span className="text-sm font-bold mt-0.5">
                                                    {time}
                                                </span>
                                                <span className={`text-xs font-semibold mt-1 ${isCurrentSelection ? 'text-white' : 'text-gray-600'}`}>
                                                    Rp {Number(court.price).toLocaleString('id-ID')}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>


                {/* siedbar */}
            <div className={`fixed top-0 right-0 h-full w-[350px] bg-white shadow-2xl border-l border-gray-100 z-50 p-6 flex flex-col justify-between transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div>
                    <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                        <div className="flex items-center gap-2 font-bold text-gray-900 text-lg">
                            <FaShoppingBag className="text-[#8A051C]" />
                            <span>Ringkasan Sewa</span>
                        </div>
                        <button
                            onClick={() => setIsSidebarOpen(false)}
                            className="p-2 hover:bg-gray-100 rounded-full transition text-gray-400 hover:text-gray-700"
                        >
                            <FaTimes />
                        </button>
                    </div>

                    {selectedCourt ? (
                        <div className="mt-6 flex flex-col gap-4">
                            <div className="w-full rounded-xl overflow-hidden shadow-inner">
                                <img src={selectedCourt.image} alt={selectedCourt.nameCourt} className="w-full h-full object-cover" />
                            </div>

                            <div>
                                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nama Lapangan</label>
                                <p className="text-lg font-bold text-gray-900">{selectedCourt.nameCourt}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-3 rounded-xl border border-gray-100">
                                <div>
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Jam Sewa</label>
                                    <p className="text-sm font-bold text-gray-800">{selectedTime}</p>
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Durasi</label>
                                    <p className="text-sm font-bold text-gray-800">2 Jam (120 Menit)</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <p className="text-sm text-gray-400 text-center mt-10">Belum ada jam sewa yang dipilih.</p>
                    )}
                </div>

                {selectedCourt && (
                    <div className="border-t border-gray-100 pt-4 mt-auto">
                        <div className="flex justify-between items-center mb-4">
                            <span className="text-sm font-medium text-gray-500">Total Pembayaran:</span>
                            <span className="text-xl font-black text-gray-900">
                                Rp {Number(selectedCourt.price).toLocaleString('id-ID')}
                            </span>
                        </div>

                        <Link to="/booking" state={{court: selectedCourt, timeSlot: selectedTime}}>
                            <button className="w-full bg-[#8A051C] hover:bg-[#700416] text-white py-3.5 rounded-xl font-bold text-sm tracking-wide shadow-sm transition active:scale-[0.99]">
                                Lanjutkan Transaksi
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}