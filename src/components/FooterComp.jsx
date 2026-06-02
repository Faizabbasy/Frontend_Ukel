import { FaInstagram } from "react-icons/fa6";

export default function FooterComp() {
    return (
        <footer className="w-full bg-white border-t border-gray-100 flex justify-center px-6 py-12">
            <div className="w-full max-w-6xl flex flex-col">

                {/* BAGIAN ATAS: Grid 5 Kolom */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
                    {/* Kolom 1 - Perusahaan */}
                    <div className="flex flex-col gap-2">
                        <h1 className="text-2xl font-extrabold text-gray-900 mb-2">ISC</h1>
                        <h2 className="text-lg font-bold text-gray-800">PT Indonesia Maju</h2>
                        <p className="text-sm text-gray-500 leading-relaxed">JL. Veteran No.201</p>
                        <p className="text-sm text-gray-500 leading-relaxed">Kota Bogor, Jawa Barat</p>
                    </div>

                    {/* Kolom 2 */}
                    <div className="flex flex-col gap-2">
                        <h1 className="text-lg font-bold text-gray-900 mb-2">Layanan</h1>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition cursor-pointer">Sewa Lapangan</a>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition cursor-pointer">Turnamen</a>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition cursor-pointer">Mitra</a>
                    </div>

                    {/* Kolom 3 */}
                    <div className="flex flex-col gap-2">
                        <h1 className="text-lg font-bold text-gray-900 mb-2">Kategori</h1>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition cursor-pointer">Basketball</a>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition cursor-pointer">Futsal</a>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition cursor-pointer">Badminton</a>
                    </div>

                    {/* Kolom 4 */}
                    <div className="flex flex-col gap-2">
                        <h1 className="text-lg font-bold text-gray-900 mb-2">Bantuan</h1>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition cursor-pointer">Hubungi Admin</a>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition cursor-pointer">Syarat & Ketentuan</a>
                        <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition cursor-pointer">Kebijakan Privasi</a>
                    </div>

                    {/* Kolom 5 */}
                    <div className="flex flex-col gap-2">
                        <h1 className="text-lg font-bold text-gray-900 mb-2">Kontak</h1>
                        <p className="text-sm text-gray-500">support@isc.id</p>
                        <p className="text-sm text-gray-500">+62 812-9005-4793</p>
                    </div>
                </div>

                <hr className="w-full border-t border-gray-200 my-8" />

                <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex gap-4 text-xl text-gray-500">
                        <a href="#" className="hover:text-pink-600 transition"><FaInstagram /></a>
                        <a href="#" className="hover:text-pink-600 transition"><FaInstagram /></a>
                        <a href="#" className="hover:text-pink-600 transition"><FaInstagram /></a>
                        <a href="#" className="hover:text-pink-600 transition"><FaInstagram /></a>
                    </div>

                    <div>
                        <p className="text-sm text-gray-400">© 2026 ISC PT Indonesia Maju. All rights reserved.</p>
                    </div>
                </div>

            </div>
        </footer>
    );
}