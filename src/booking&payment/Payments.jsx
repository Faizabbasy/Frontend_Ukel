import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

export default function PaymentSelection() {
    const location = useLocation();
    const navigate = useNavigate();

    const { booking, court } = location.state || {};

    const [paymentMethod, setPaymentMethod] = useState("");
    const [fileProof, setFileProof] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!booking || !court) {
        return (
            <div className="p-10 text-center">
                <p className="text-gray-500">Data booking tidak ditemukan.</p>
                <button onClick={() => navigate("/category")} className="mt-2 rounded bg-red-800 px-4 py-2 text-white">Kembali</button>
            </div>
        );
    }

    const handlePaySubmit = async (e) => {
        e.preventDefault();
        if (!paymentMethod) return alert("Silakan pilih metode pembayaran!");

        setLoading(true);

        // Gunakan FormData karena ada upload file bukti tf
        const formData = new FormData();
        formData.append("booking_id", booking.id);
        formData.append("payment_method", paymentMethod);

        if (paymentMethod === "transfer") {
            if (!fileProof) {
                alert("Bukti transfer wajib diunggah!");
                setLoading(false);
                return;
            }
            formData.append("payment_proof", fileProof);
        }

        try {
            const response = await axios.post("http://localhost:3000/payments", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            if (response.status === 201) {
                alert("Pembayaran berhasil dikirim!");

                navigate("/Detail", {
                    state: {
                        booking: booking,
                        court: court,
                        payment: response.data.data 
                    }
                });
            }
        } catch (error) {
            if (error.response) {
                console.error("Eror dari Backend:", error.response.data);
                alert(`Gagal dari server: ${error.response.data.message || "Periksa validasi backend"}`);
            } else if (error.request) {
                console.error("Request mampet di jalan:", error.request);
                alert("Koneksi ditolak oleh backend! Cek konfigurasi CORS atau port server abang.");
            } else {
                console.error("Eror Setup Axios:", error.message);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                <h1 className="mb-4 text-xl font-bold text-gray-800">Pilih Metode Pembayaran</h1>

                <div className="mb-4 space-y-1 rounded-lg bg-gray-50 p-3 text-xs text-gray-600">
                    <p><strong>ID Booking:</strong> #{booking.id}</p>
                    <p><strong>Lapangan:</strong> {court.nameCourt}</p>
                    <p className="font-bold text-red-800">Total: Rp {Number(booking.total_price).toLocaleString("id-ID")}</p>
                </div>

                <form onSubmit={handlePaySubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                        <button type="button" onClick={() => setPaymentMethod("transfer")} className={`rounded-xl border p-3 text-xs font-bold transition ${paymentMethod === "transfer" ? "border-red-800 bg-red-50 text-red-800" : "bg-white text-gray-700"}`}> Bank Transfer</button>
                        <button type="button" onClick={() => setPaymentMethod("qris")} className={`rounded-xl border p-3 text-xs font-bold transition ${paymentMethod === "qris" ? "border-red-800 bg-red-50 text-red-800" : "bg-white text-gray-700"}`}> QRIS</button>
                    </div>

                    {paymentMethod === "transfer" && (
                        <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-3 text-xs space-y-1">
                            <p>Transfer ke <b>BCA 12345678</b></p>
                            <input type="file" accept="image/*" onChange={(e) => setFileProof(e.target.files[0])} className="w-full pt-1" required />
                        </div>
                    )}

                    <button type="submit" disabled={loading} className="w-full rounded-lg bg-[#8A051C] py-2.5 text-sm font-bold text-white disabled:bg-gray-400">
                        {loading ? "Memproses..." : "Konfirmasi Pembayaran"}
                    </button>
                </form>
            </div>
        </div>
    );
}