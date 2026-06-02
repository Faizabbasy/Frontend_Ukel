import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Create() {
    const [nameCategory, setNameCategory] = useState('');
    const [image, setImage] = useState(null); 
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        if (!nameCategory || !image) {
            setError('Semua kolom termasuk file gambar wajib diisi!');
            setLoading(false);
            return;
        }

        try {
            const formData = new FormData();
            formData.append('name', nameCategory);
            formData.append('image', image); 

            const response = await axios.post('http://localhost:3000/categories', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data'
                }
            });

            if (response.status === 201 || response.status === 200) {
                navigate('/Create');
            }
        } catch (err) {
            console.error('Error upload:', err);
            setError(err.response?.data?.message || 'Gagal mengupload data.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl border border-gray-200 shadow-md p-8">
                
                <Link to="/admin/category" className="text-sm text-indigo-600 hover:text-indigo-800 font-medium mb-4 inline-block">
                    ← Kembali
                </Link>

                <h2 className="text-2xl font-bold text-gray-800 mb-2">Tambah Kategori</h2>
                <p className="text-sm text-gray-500 mb-6">Pilih file gambar langsung dari perangkat komputer/HP Anda.</p>

                {error && (
                    <div className="mb-4 p-3 bg-rose-50 text-rose-600 text-sm rounded-xl border border-rose-200">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                    
                    {/* Input Teks */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kategori</label>
                        <input 
                            type="text"
                            value={nameCategory}
                            onChange={(e) => setNameCategory(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none text-sm text-gray-900"
                        />
                    </div>

                    {/* Input File Gambar */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Pilih File Gambar</label>
                        <input 
                            type="file"
                            accept="image/*" // Membatasi hanya file gambar yang bisa dipilih
                            onChange={(e) => setImage(e.target.files[0])} // Mengambil data file pertama
                            className="w-full px-3 py-2 rounded-xl border border-gray-300 text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-semibold py-2.5 rounded-xl text-sm shadow-sm transition duration-200"
                    >
                        {loading ? 'Mengupload...' : 'Simpan & Upload'}
                    </button>

                </form>

            </div>
        </div>
    );
}