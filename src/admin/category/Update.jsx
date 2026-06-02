import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function Update() {
    const [nameCategory, setNameCategory] = useState('');
    const [image, setImage] = useState(null);
    const { id } = useParams(); 
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:3000/categories/${id}`)
            .then(res => {
                const category = res.data.data;
                setNameCategory(category.nameCategory); 
            })
            .catch(err => console.log(err));
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault(); 
        
        const formData = new FormData();
        formData.append('name', nameCategory); 
        
        if (image) {
            formData.append('image', image);
        }

        try {
            await axios.put(`http://localhost:3000/categories/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            navigate('/adminCategory');
        } catch (err) {
            alert(err.response?.data?.message || 'Gagal update data');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8 border border-gray-200">
                
                <Link to="/admin/category" className="text-sm text-indigo-600 block mb-4">← Kembali</Link>
                <h2 className="text-xl font-bold text-gray-800 mb-6">Edit Kategori</h2>

                <form onSubmit={handleUpdate} className="space-y-5">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Kategori</label>
                        <input 
                            type="text"
                            value={nameCategory}
                            onChange={(e) => setNameCategory(e.target.value)}
                            className="w-full px-4 py-2 rounded-xl border outline-none text-sm"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ganti Gambar (Opsional)</label>
                        <input 
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                                const file = e.target.files[0];
                                setImage(file);
                                setPreview(URL.createObjectURL(file)); 
                            }}
                            className="w-full text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:text-indigo-700"
                        />
                    </div>

                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm transition">
                        Simpan Perubahan
                    </button>
                </form>

            </div>
        </div>
    );
}