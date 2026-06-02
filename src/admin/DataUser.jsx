import { useState, useEffect } from 'react'; 
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function DataUser() {
    const [data, setData] = useState([]);

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await axios.get('http://localhost:3000/profile');

                if (response.data && response.data.data) {
                    setData(response.data.data);
                } else {
                    setData(response.data);
                }
            } catch (error) {
                console.error('Error:', error);
            }
        };

        getData();
    }, []);

    return (
        <div className='w-full min-h-screen bg-gray-50 p-6 md:p-12 flex justify-center items-start'>
            <div className='w-full max-w-5xl bg-white rounded-xl shadow-md overflow-hidden border border-gray-200'>

                <div className='p-6 border-b border-gray-200 bg-white'>
                    <h2 className='text-xl font-bold text-gray-800'>Daftar Pengguna</h2>
                    <p className='text-sm text-gray-500 mt-1'>Menampilkan seluruh data profil user aktif.</p>
                </div>

                <div className='overflow-x-auto'>
                    <table className='w-full text-left border-collapse'>
                        <thead>
                            <tr className='bg-gray-100 border-b border-gray-200 text-gray-600 uppercase text-xs font-semibold tracking-wider'>
                                <th className='px-6 py-4'>Name</th>
                                <th className='px-6 py-4'>Username</th>
                                <th className='px-6 py-4'>Phone Number</th>
                            </tr>
                        </thead>

                        <tbody className='divide-y divide-gray-200 text-gray-700 text-sm'>
                            {data.length > 0 ? (
                                data.map((item, index) => (
                                    <tr key={item.id || index} className='hover:bg-indigo-50 transition-colors duration-700'>
                                        <td className='px-6 py-4 font-medium text-gray-900'>{item.name}</td>
                                        <td className='px-6 py-4 text-gray-500'>@{item.username}</td>
                                        <td className='px-6 py-4'>{item.phoneNumber}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className='px-6 py-10 text-center text-gray-400 italic'>
                                        Tidak ada data user.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    )

};