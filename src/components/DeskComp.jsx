import { RiStarSFill } from "react-icons/ri";
import { Link } from "react-router-dom";


export default function DeskComp() {
    return (
        <div className="w-full flex justify-center px-4 py-8 ">
            <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* LEFT CONTENT */}
                <div className="lg:col-span-2">
                    <h1 className="text-4xl font-bold mb-4">
                        The Bucketlist Bogor
                    </h1>

                    <div className="flex items-center gap-2 text-gray-600 mb-6">
                        <span> 5.0</span> < RiStarSFill />
                        <span>Kota Bogor, Jawa Barat</span>
                    </div>

                    <div className="inline-block px-3 py-1 bg-gray-200 rounded-md text-sm mb-8">
                        Basketball, Futsal, Badminton
                    </div>

                    <hr className="mb-8" />

                    <div className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">
                            Deskripsi
                        </h2>

                        <ul className="space-y-2 text-gray-700">
                            <li>- Main Court FIBA Standard</li>
                            <li>- 1on1 Courts</li>
                            <li>- Basketball Gallery (Museum)</li>
                            <li>
                                - Booking for Photoshoot / Event can contact Admin
                            </li>
                            <li>
                                - Booking Half Court only for 2-8 people
                            </li>
                        </ul>
                    </div>

                    <div className="mb-8">
                        <h2 className="text-2xl font-semibold mb-4">
                            Aturan Venue
                        </h2>

                        <p className="text-gray-700 leading-7">
                            Apabila ada Event yang menggunakan Sound System,
                            Scoring Board, Shotclock, fasilitas, atau
                            perlengkapan lainnya, harap menghubungi admin.
                        </p>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow">
                        <h2 className="text-xl font-semibold mb-2">
                            Lokasi Venue
                        </h2>

                        <p className="text-gray-700">
                            Jl. R.H. Moh. Tohir No. 1
                        </p>
                    </div>

                    <hr className="border-gray-200 mt-6" />


                    <div className="bg-white ">
                        <h2 className="text-3xl font-semibold mt-2">
                            Fasilitas
                        </h2>

                        <div className="p-6">

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

                                <div className="flex items-center gap-3">
                                    <span></span>
                                    <p>Cafe & Resto</p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span></span>
                                    <p>Hot Shower</p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span></span>
                                    <p>Jual Minuman</p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span></span>
                                    <p>Musholla</p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span></span>
                                    <p>Parkir Mobil</p>
                                </div>

                                <div className="flex items-center gap-3">
                                    <span></span>
                                    <p>Parkir Motor</p>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-white rounded-2xl p-6 shadow">
                        <p className="text-gray-500 mb-2">Mulai dari</p>

                        <h2 className="text-4xl font-bold mb-4">
                            Rp 75,000
                        </h2>

                        <button className="w-full bg-red-700 hover:bg-red-800 text-white py-3 rounded-xl font-semibold transition">
                            <Link to="/category">
                                Cek Ketersediaan
                            </Link>
                        </button>
                    </div>

                    <div className="bg-white rounded-2xl p-6 shadow">
                        <h3 className="text-xl font-semibold mb-4">
                            Booking lewat aplikasi lebih banyak keuntungan!
                        </h3>

                        <ul className="space-y-3 text-gray-700">
                            <li> Opsi pembayaran DP</li>
                            <li> Reschedule jadwal booking</li>
                            <li> Lebih banyak promo & voucher</li>
                        </ul>

                    </div>

                </div>
            </div>
        </div>
    );
}