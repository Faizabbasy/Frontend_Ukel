import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import axios from "axios";

export default function BookingPage() {
    const location = useLocation();
    const navigate = useNavigate();

    const { court, timeSlot } = location.state || {};

    const [bookingDate, setBookingDate] = useState("");
    const [bookingType, setBookingType] = useState("regular");
    const [loading, setLoading] = useState(false);

    if (!court || !timeSlot) {
        return (
            <div className="p-10 text-center">
                <p className="mb-4 text-gray-500">
                    Kamu belum memilih lapangan atau jam sewa.
                </p>

                <Link
                    to="/category"
                    className="rounded bg-red-800 px-4 py-2 text-white"
                >
                    Pilih Lapangan
                </Link>
            </div>
        );
    }

    const [startTime, endTime] = timeSlot.split(" - ");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!bookingDate) {
            return alert("Silakan pilih tanggal booking.");
        }

        setLoading(true);

        try {
            const payload = {
                user_id: 1, 
                court_id: Number(court.id),
                booking_date: bookingDate,
                start_time: `${startTime}:00`,
                end_time: `${endTime}:00`,
                booking_type: bookingType,
            };

            // 1. Bikin data booking dulu di backend
            const response = await axios.post("http://localhost:3000/bookings", payload);

            if (response.status === 201) {
                alert("Booking berhasil dibuat! Lanjut ke pembayaran.");

                navigate("/payment", {
                    state: {
                        booking: response.data.data, 
                        court: court,
                    },
                });
            }
        } catch (error) {
            console.error(error);
            alert(error.response?.data?.message || "Jadwal bentrok atau terjadi kesalahan.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
            <div className="grid w-full max-w-5xl md:grid-cols-2">

                {/* Informasi Lapangan */}
                <div className="overflow-hidden rounded-xl bg-white shadow-sm">
                    <img
                        src={court.image}
                        alt={court.nameCourt}
                        className="h-72 w-full object-cover"
                    />

                    <div className="p-4">
                        <h2 className="text-xl font-bold text-gray-800">
                            {court.nameCourt}
                        </h2>

                        <p className="text-gray-500">
                            Kategori: {court.category_id}
                        </p>
                        <p className="text-gray-500">
                            Harga per jam: Rp {Number(court.price).toLocaleString("id-ID")}
                        </p>
                    </div>
                </div>

                {/* Form Booking */}
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h1 className="mb-4 text-2xl font-bold text-gray-800">
                        Konfirmasi Booking
                    </h1>

                    <div className="mb-6 space-y-2 rounded-lg bg-gray-50 p-4 text-sm">
                        <p>
                            <strong>Lapangan:</strong> {court.nameCourt}
                        </p>

                        <p>
                            <strong>Jam Sesi:</strong> {timeSlot}
                        </p>

                        <p>
                            <strong>Harga:</strong>{" "}
                            Rp {Number(court.price).toLocaleString("id-ID")}
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Pilih Tanggal
                            </label>

                            <input
                                type="date"
                                value={bookingDate}
                                onChange={(e) =>
                                    setBookingDate(e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 p-2 outline-none focus:border-red-800"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium">
                                Tipe Booking
                            </label>

                            <select
                                value={bookingType}
                                onChange={(e) =>
                                    setBookingType(e.target.value)
                                }
                                className="w-full rounded-lg border border-gray-300 bg-white p-2 outline-none focus:border-red-800"
                            >
                                <option value="regular">
                                    Regular (Sekali Main)
                                </option>
                                <option value="flexible">
                                    Flexible (Berlangganan)
                                </option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-[#8A051C] py-2.5 font-bold text-white transition hover:bg-[#700416] disabled:bg-gray-400"
                        >
                            {loading
                                ? "Memproses..."
                                : "Lanjut ke Pembayaran"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}