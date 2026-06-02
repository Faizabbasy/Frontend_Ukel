import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function CreateCourt() {
    const [nameCourt, setNameCourt] = useState('');
    const [price, setPrice] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [status, setStatus] = useState('available'); 
    const [image, setImage] = useState(null);
    const [categories, setCategories] = useState([]); 
    
    const navigate = useNavigate();

    useEffect(() => {
        axios.get('http://localhost:3000/categories') 
            .then(res => {
                setCategories(res.data.data || []);
            })
            .catch(err => console.error("Gagal mengambil data kategori:", err));
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();

        //validasi
        if (!image) {
            alert('Gambar lapangan tidak boleh kosong!');
            return;
        }

        const formData = new FormData();
        formData.append('nameCourt', nameCourt);
        formData.append('price', Number(price));        
        formData.append('category_id', Number(categoryId));   
        formData.append('status', status);
        formData.append('image', image);                 

        try {
            await axios.post('http://localhost:3000/courts', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Lapangan baru berhasil ditambahkan!');
            navigate('/AdminCourt');
        } catch (error) {
            if (error.response?.data?.data) {
                console.log("Detail Error Validasi:", error.response.data.data);
                alert(`Gagal: ${error.response.data.data[0].message}`);
            } else {
                alert(error.response?.data?.message || 'Gagal menambahkan lapangan');
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8 border border-gray-200">
                
                <Link to="/admin/court" className="text-sm text-indigo-600 block mb-4">← Kembali</Link>
                <h2 className="text-xl font-bold text-gray-800 mb-6">Tambah Lapangan Baru</h2>

                <form onSubmit={handleCreate} className="space-y-5">
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lapangan</label>
                        <input 
                            type="text"
                            placeholder="Contoh: Lapangan Futsal A"
                            value={nameCourt}
                            onChange={(e) => setNameCourt(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border outline-none text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Kategori Lapangan</label>
                        <select
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border outline-none text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                            required
                        >
                            <option value="" disabled>-- Pilih Kategori --</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.nameCategory || cat.name} 
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Harga Sesi</label>
                        <input 
                            type="number"
                            placeholder="Masukkan nominal harga"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border outline-none text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status Awal</label>
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border outline-none text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        >
                            <option value="available">Available</option>
                            <option value="maintenance">Maintenance</option>
                            <option value="non-active">Non-Active</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Upload Gambar Lapangan</label>
                        <input 
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="w-full text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition"
                            required 
                        />
                    </div>
                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm shadow-sm transition">
                        Tambah Lapangan
                    </button>
                    
                </form>

            </div>
        </div>
    );
}