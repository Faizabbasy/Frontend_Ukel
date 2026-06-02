import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function AdminCourt() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchCourt = async () => {
            try {
                const response = await axios.get('http://localhost:3000/courts');
                if (response.data && response.data.data) {
                    setData(response.data.data);
                } else {
                    setData(response.data);
                }
            } catch (error) {
                console.error('Error mengambil data lapangan:', error);
            }
        };

        fetchCourt();   
    }, []);


    const handleDelete = async (id, nameCategory) => {
        const confirmCheck = window.confirm(`Apakah abang yakin ingin menghapus kategori "${nameCategory}"? Semua gambar terkait akan dihapus.`);
        if (!confirmCheck) return;

        try {
            const response = await axios.delete(`http://localhost:3000/courts/${id}`);

            if (response.status === 200 || response.data.status === 200) {
                alert('Sukses! Kategori berhasil dihapus.');
                getData(); 
            }
        } catch (error) {
            console.error('Error saat menghapus kategori:', error);
            alert('Gagal menghapus data kategori. Periksa koneksi backend atau routing abang.');
        }
    };

    return (
        <>
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden p-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Manajemen Lapangan</h2>
                    <Link to="/CreateCourt" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition duration-200">
                        + Create New Court
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-gray-600 uppercase text-xs font-semibold tracking-wider border-b">
                                <th className='px-6 py-4'>Kategori</th>
                                <th className="px-6 py-4">Nama Lapangan</th>
                                <th className="px-6 py-4">Harga</th>
                                <th className="px-6 py-4">Image</th>
                                <th className="px-6 py-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 text-sm">
                            {data.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50/70">
                                    <td className='px-6 py-3 font-semibold text-gray-900'>{item.category_id}</td>
                                    <td className="px-6 py-3 font-semibold text-gray-900">{item.nameCourt}</td>
                                    <td className="px-6 py-3 font-semibold text-gray-900">Rp {item.price}</td>
                                    <td className="px-6 py-3">
                                        <img src={item.image} alt={item.nameCourt} className="w-16 h-12 object-cover rounded-lg" />
                                    </td>
                                    <td className="px-6 py-3 text-center">
                                        <div className="flex justify-center gap-3">
                                            <Link to={`/UpdateCourt/${item.id}`} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition">
                                                Update
                                            </Link>
                                            <button 
                                            onClick={() => handleDelete(item.id, item.nameCourt)}
                                            className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition">
                                                Hapus
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}