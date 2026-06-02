import { useState, useEffect } from 'react'; 
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function AdminCategory() {
    const [data, setData] = useState([]);

    const getData = async () => {
        try {
            const response = await axios.get('http://localhost:3000/categories');
            if (response.data && response.data.data) {
                setData(response.data.data);
            } else {
                setData(response.data);
            }
        } catch (error) {
            console.error('Error mengambil data:', error);
        }
    };

    useEffect(() => {
        getData();
    }, []);

    const handleDelete = async (id, nameCategory) => {
        const confirmCheck = window.confirm(`Apakah abang yakin ingin menghapus kategori "${nameCategory}"? Semua gambar terkait akan dihapus.`);
        if (!confirmCheck) return;

        try {
            const response = await axios.delete(`http://localhost:3000/categories/${id}`);
            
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
                    <h2 className="text-2xl font-bold text-gray-800">Manajemen Kategori</h2>
                    <Link to="/Create" className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-sm font-semibold transition duration-200">
                        + Create New Category
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-100 text-gray-600 uppercase text-xs font-semibold tracking-wider border-b">
                                <th className="px-6 py-4">Gambar</th>
                                <th className="px-6 py-4">Nama Kategori</th>
                                <th className="px-6 py-4 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 text-sm">
                            {data.length === 0 ? (
                                <tr>
                                    <td colSpan="3" className="py-8 text-center text-gray-400 font-medium">
                                        Belum ada data kategori. 📥
                                    </td>
                                </tr>
                            ) : (
                                data.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50/70">
                                        <td className="px-6 py-3">
                                            <img src={item.image} className="w-16 h-12 object-cover rounded-lg" alt={item.nameCategory} />
                                        </td>
                                        <td className="px-6 py-3 font-semibold text-gray-900">{item.nameCategory}</td>
                                        <td className="px-6 py-3 text-center">
                                            <div className="flex justify-center gap-3">
                                                <Link to={`/Update/${item.id}`} className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition">
                                                    Update
                                                </Link>
                                                
                                                {/*PASANG TRIGGER ONCLICK PADA TOMBOL HAPUS */}
                                                <button 
                                                    onClick={() => handleDelete(item.id, item.nameCategory)}
                                                    className="bg-rose-600 hover:bg-rose-700 text-white px-3 py-1.5 rounded-lg text-xs font-medium transition active:scale-95"
                                                >
                                                    Hapus
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}