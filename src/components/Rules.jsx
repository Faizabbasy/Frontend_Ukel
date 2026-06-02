import { FaPlay } from "react-icons/fa";

export default function Rules() {
    return (
        <>
            <div className="w-full flex justify-center px-4 py-8">
                <div className="w-full max-w-6xl">
                    <div className="bg-white">
                        {/* Line abu-abu atas */}
                        <hr className="border-gray-200" />

                        {/* Judul dengan ikon ber-background bulat abu-abu */}
                        <div className="flex items-center gap-4 mt-6 mb-4 text-gray-900">
                            {/* Pembungkus bulat abu-abu */}
                            <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                                {/* Ikon warna merah (geser sedikit ke kanan dengan pl-0.5 agar pas di tengah segitiganya) */}
                                <FaPlay className="text-sm text-red-600 ml-0.5" />
                            </div>
                            
                            <h2 className="text-3xl font-semibold capitalize">
                                cancellation rules
                            </h2>
                        </div>

                        <div className="p-6">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div className="flex items-center gap-3">
                                    <p className="ms-9 text-start">
                                        Reservasi terbagi menjadi dua pembayaran, berlaku untuk refund dan tidak berlaku refund
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Line abu-abu bawah */}
                        <hr className="border-gray-200 mt-6" />
                    </div>
                </div>
            </div>
        </>
    );
}