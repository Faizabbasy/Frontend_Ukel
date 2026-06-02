import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function CategoryComp() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            try {
                const response = await axios.get(
                    'http://localhost:3000/categories'
                );

                if (response.data?.data) {
                    setData(response.data.data);
                } else {
                    setData(response.data);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        getData();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="relative h-[300px]">
                <img
                    src="https://images.unsplash.com/photo-1517466787929-bc90951d0974"
                    alt="Sport"
                    className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-white">
                    <h1 className="text-4xl md:text-6xl font-bold">
                        Categories
                    </h1>

                    <p className="mt-4 text-lg text-gray-200">
                        Choose your favorite sport category
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-14">
                <div className="mb-10 text-center">
                    <h2 className="text-3xl font-bold text-slate-800">
                        Explore Categories
                    </h2>

                    <div className="w-24 h-1 bg-red-600 mx-auto mt-3 rounded-full"></div>
                </div>

                {loading ? (
                    <div className="flex justify-center items-center py-20">
                        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {data.map((item) => (
                            <Link
                                key={item.id}
                                to={`/courts/${item.id}`}
                                className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                            >
                                {/* Image */}
                                <div className="overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.nameCategory}
                                        className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <h3 className="text-2xl font-bold text-slate-800 text-center">
                                        {item.nameCategory}
                                    </h3>

                                    <p className="text-gray-500 text-center mt-2">
                                        Explore available courts
                                    </p>

                                    <div className="mt-5 flex justify-center">
                                        <span className="px-5 py-2 bg-red-600 text-white rounded-full text-sm font-medium group-hover:bg-red-700 transition">
                                            View Courts →
                                        </span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}