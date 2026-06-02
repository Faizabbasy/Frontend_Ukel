import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export default function BookingDetail() {
    const location = useLocation();
    const navigate = useNavigate();

    const { booking, court, payment } = location.state || {};

    if (!booking || !court || !payment) {
        return (
            <div className="p-10 text-center">
                <p className="text-gray-500">Detail data transaksi tidak ditemukan.</p>
                <button onClick={() => navigate("/category")} className="mt-2 rounded bg-gray-800 px-4 py-2 text-white">Kembali ke Menu</button>
            </div>
        );
    }

    const handleCancelAction = async () => {
        // Mengambil ID langsung dari objek booking yang dibongkar dari state
        const bookingId = booking?.id;

        if (!bookingId) {
            alert("ID Transaksi tidak ditemukan, gagal membatalkan.");
            return;
        }

        if (!window.confirm("Apakah yakin ingin membatalkan sewa lapangan ini?")) return;

        try {
            await axios.delete(`http://localhost:3000/bookings/${bookingId}`);

            alert("Booking Berhasil Dibatalkan!");
            navigate("/category");
        } catch (error) {
            console.error(error);
            const pesanError = error.response?.data?.message || "Gagal membatalkan transaksi.";
            alert(pesanError);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md space-y-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-md">
                <h1 className="text-center text-xl font-black text-gray-800 border-b pb-3 border-gray-100">Nota Detail Transaksi</h1>

                <div className="space-y-2 text-xs text-gray-600">
                    <div className="flex justify-between"><span>User ID Penyewa:</span><span className="font-bold">#{booking.user_id}</span></div>
                    <div className="flex justify-between"><span>Court ID / Lapangan:</span><span className="font-bold">#{court.id} - {court.nameCourt}</span></div>
                    <div className="flex justify-between"><span>Tanggal Main:</span><span className="font-medium">{booking.booking_date}</span></div>
                    <div className="flex justify-between"><span>Sesi Jam:</span><span className="font-medium">{booking.start_time} - {booking.end_time}</span></div>
                    <div className="flex justify-between"><span>Waktu Pembayaran:</span><span className="font-medium">{payment.payment_date ? new Date(payment.payment_date).toLocaleString("id-ID") : "-"}</span></div>
                    <div className="flex justify-between border-t pt-2 border-gray-100 font-bold">
                        <span>Metode Pembayaran:</span>
                        <span className="uppercase text-red-800">{payment.payment_method}</span>
                    </div>
                    <div className="flex justify-between font-bold">
                        <span>Status Pembayaran:</span>
                        <span className={`uppercase ${payment.status === 'paid' ? 'text-green-600' : 'text-amber-500'}`}>{payment.status}</span>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-gray-50 p-4 text-center">
                    {payment.payment_method === "qris" ? (
                        <div className="space-y-1">
                            <p className="text-xs font-bold text-gray-500">Barcode Tiket Masuk (QRIS):</p>
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg"
                                alt="QRIS Barcode"
                                className="mx-auto h-40 w-40 rounded border bg-white p-1 shadow-sm"
                            />
                            <p className="text-[10px] text-green-600 font-medium">Lunas</p>
                        </div>
                    ) : (
                        <div className="w-full space-y-1">
                            <p className="text-xs font-bold text-gray-500">File Bukti Transfer Terupload:</p>
                            <img
                                src={payment.payment_proof}
                                alt="Bukti Transfer"
                                className="mx-auto max-h-44 rounded border object-cover shadow-sm"
                                onError={(e) => { e.target.src = "https://placehold.co/300x200?text=Bukti+Sedang+Ditinjau"; }}
                            />
                            <p className="text-[10px] text-amber-600 font-medium bg-amber-50 p-1 rounded border border-amber-100">Menunggu verifikasi manual oleh admin</p>
                        </div>
                    )}
                </div>

                <div className="pt-2">
                    {booking.booking_type === "flexible" ? (
                        <button onClick={handleCancelAction} className="w-full rounded-lg border border-red-500 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50">
                            Batalkan Booking
                        </button>
                    ) : (
                        <div className="rounded-lg bg-gray-100 p-2 text-center text-[11px] font-medium italic text-gray-400">
                            Tipe Regular tidak dapat dibatalkan atau direfund
                        </div>
                    )}

                    <button onClick={() => navigate("/category")} className="mt-2 w-full rounded-lg bg-gray-800 py-2 text-sm font-bold text-white">
                        Selesaikan Pesanan
                    </button>
                </div>
            </div>
        </div>
    );
}