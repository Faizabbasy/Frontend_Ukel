import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function UpdateCourt() {
    const [nameCourt, setNameCourt] = useState('');
    const [price, setPrice] = useState('');
    const [categoryId, setCategoryId] = useState(''); 
    const [status, setStatus] = useState('available'); 
    const [image, setImage] = useState(null);

    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        axios.get(`http://localhost:3000/courts/${id}`)
            .then(res => {
                const court = res.data.data;
                setNameCourt(court.nameCourt);
                setPrice(court.price);
                setCategoryId(court.category_id); 
                setStatus(court.status);         
            })
            .catch(err => console.log(err));
    }, [id]);

    const handleUpdate = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('nameCourt', nameCourt);
        formData.append('price', Number(price));      
        formData.append('category_id', Number(categoryId)); 
        formData.append('status', status);             

        if (image) {
            formData.append('image', image); 
        }

        try {
            await axios.put(`http://localhost:3000/courts/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Data Lapangan berhasil diubah!');
            navigate('/AdminCourt');
        } catch (error) {
            if (error.response?.data?.data) {
                console.log("Detail Error Validasi:", error.response.data.data);
                alert(`Error Validasi: ${error.response.data.data[0].message}`);
            } else {
                alert(error.response?.data?.message || 'Gagal update data');
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-8 border border-gray-200">

                <Link to="/admin/court" className="text-sm text-indigo-600 block mb-4">← Kembali</Link>
                <h2 className="text-xl font-bold text-gray-800 mb-6">Edit Lapangan</h2>

                <form onSubmit={handleUpdate} className="space-y-5">

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lapangan</label>
                        <input
                            type="text"
                            value={nameCourt}
                            onChange={(e) => setNameCourt(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border outline-none text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Harga Sesi</label>
                        <input
                            type="number"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border outline-none text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Status Lapangan</label>
                        <select
                            value={status || ''} 
                            onChange={(e) => setStatus(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border outline-none text-sm text-gray-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
                        >
                            <option value="" disabled>-- Pilih Status --</option> 
                            <option value="available">Available</option>
                            <option value="maintenance">Maintenance</option>
                            <option value="non-active">Non-Active</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Ganti Gambar (Opsional)</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            className="w-full text-sm text-gray-500 file:mr-4 file:py-1.5 file:px-4 file:rounded-xl file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 transition"
                        />
                    </div>

                    <button type="submit" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 rounded-xl text-sm shadow-sm transition">
                        Simpan Perubahan
                    </button>

                </form>

            </div>
        </div>
    );
}