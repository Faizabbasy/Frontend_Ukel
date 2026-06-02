import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function AdminConfirmation() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(null); 

    const fetchPayments = async () => {
        try {
            setLoading(true);
            const response = await axios.get("http://localhost:3000/payments");

            if (response.data && response.data.data) {
                setPayments(response.data.data);
            } else {
                setPayments(response.data);
            }
        } catch (error) {
            console.error("Gagal mengambil data pembayaran:", error);
            alert("Gagal memuat data dari server backend.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPayments();
    }, []);

    const handleConfirm = async (payId, bookingId, statusAction) => {
        const check = window.confirm(`Apakah abang yakin ingin mengubah status menjadi ${statusAction.toUpperCase()}?`);
        if (!check) return;

        try {
            await axios.put(`http://localhost:3000/payments/${payId}/confirm`, {
                status: statusAction
            });

            if (bookingId) {
                try {
                    await axios.patch(`http://localhost:3000/bookings/${bookingId}/status`, {
                        status: statusAction
                    });
                    console.log(`Sinkronisasi Berhasil: Booking #${bookingId} diubah ke ${statusAction}`);
                } catch (bookingErr) {
                    console.error("Gagal sinkronisasi otomatis ke tabel bookings:", bookingErr);
                }
            }

            alert(`Sukses! Transaksi #${payId} sekarang berstatus ${statusAction.toUpperCase()}`);
            fetchPayments();

        } catch (error) {
            console.error("Error konfirmasi admin:", error);
            if (error.response && error.response.data) {
                const errorDetail = error.response.data.error_asli || error.response.data.message;
                alert(` Backend Error 500: ${errorDetail}`);
            } else {
                alert("Gagal memperbarui status pembayaran. Periksa terminal backend abang.");
            }
        }
    };

    if (loading) {
        return <div className="text-center py-20 font-bold text-gray-500">Memuat data transaksi admin... ⏳</div>;
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6 md:p-10">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Manajemen Kategori</h2>

                <div className="flex gap-3">

                        <a
                            href="http://localhost:3000/payments/export/excel"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-xl text-sm font-semibold transition duration-200 flex items-center gap-2 shadow-sm"
                        >
                            Export Laporan Excel
                        </a>

                    <Link to="/Create" className="bg-rose-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition duration-200">
                        + Create New Category
                    </Link>
                </div>
            </div>
            <div className="mx-auto max-w-6xl">

                <div className="mb-8">
                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">Dashboard Admin</h1>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-xs uppercase font-bold text-gray-700 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4">ID Transaksi</th>
                                <th className="px-6 py-4">ID Booking</th>
                                <th className="px-6 py-4">Metode</th>
                                <th className="px-6 py-4">Bukti Transfer</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {payments.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="py-12 text-center text-gray-400 font-medium">
                                        Belum ada riwayat pembayaran yang masuk. 📥
                                    </td>
                                </tr>
                            ) : (
                                payments.map((pay) => (
                                    <tr key={pay.id} className="hover:bg-gray-50/80 transition">
                                        <td className="px-6 py-4 font-bold text-gray-900">#{pay.id}</td>
                                        <td className="px-6 py-4 font-medium text-gray-500">#{pay.booking_id || pay.bookingId}</td>
                                        <td className="px-6 py-4">
                                            <span className="rounded-md bg-gray-100 px-2.5 py-1 text-xs uppercase text-gray-700 tracking-wider">
                                                {pay.payment_method}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {pay.payment_proof ? (
                                                <button
                                                    onClick={() => setSelectedImage(`http://localhost:3000/uploads/${pay.payment_proof}`)}
                                                    className="rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600 hover:bg-indigo-100 transition shadow-sm"
                                                >
                                                    Lihat Bukti
                                                </button>
                                            ) : (
                                                <span className="text-xs text-gray-400 italic font-medium">Otomatis Lunas (QRIS)</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${pay.status === 'paid' ? 'bg-green-100 text-green-800' :
                                                pay.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-red-100 text-red-800'
                                                }`}>
                                                <span className={`w-1.5 h-1.5 rounded-full ${pay.status === 'paid' ? 'bg-green-500' :
                                                    pay.status === 'pending' ? 'bg-yellow-500' :
                                                        'bg-red-500'
                                                    }`} />
                                                {pay.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            {pay.status === 'pending' ? (
                                                <div className="flex justify-center gap-2">
                                                    <button
                                                        onClick={() => handleConfirm(pay.id, pay.booking_id || pay.bookingId, 'paid')}
                                                        className="rounded-xl bg-green-600 px-4 py-2 text-xs font-bold text-white hover:bg-green-700 shadow-sm transition transform hover:scale-[1.02] active:scale-[0.98]"
                                                    >
                                                        Confirm
                                                    </button>
                                                    <button
                                                        onClick={() => handleConfirm(pay.id, pay.booking_id || pay.bookingId, 'rejected')}
                                                        className="rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white hover:bg-red-700 shadow-sm transition transform hover:scale-[1.02] active:scale-[0.98]"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-xs text-gray-400 font-medium">Selesai diproses</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {selectedImage && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
                    <div className="relative max-w-md w-full rounded-2xl bg-white p-5 shadow-2xl transform transition">
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute -top-3 -right-3 rounded-full bg-red-600 p-2 text-sm font-bold text-white shadow-md hover:bg-red-700 transition"
                        >
                            X
                        </button>
                        <h3 className="mb-3 text-sm font-bold text-gray-800 tracking-wide">Pratinjau Bukti Transfer User:</h3>
                        <div className="w-full bg-gray-50 border border-gray-100 rounded-xl overflow-hidden shadow-inner">
                            <img src={selectedImage} alt="Bukti Transfer" className="max-h-[60vh] w-full object-contain mx-auto" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}