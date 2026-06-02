import DataUser from './DataUser';
import {
    FaUsers,
    FaFutbol,
    FaCalendarCheck,
    FaMoneyBillWave,
} from 'react-icons/fa';

export default function DashboardAdmin() {
    
    return (
        <div className="min-h-screen bg-slate-100 p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-slate-800">
                    Dashboard Admin
                </h1>

                <p className="text-slate-500 mt-2">
                    Selamat datang di pusat kendali ISC Sports Center
                </p>
            </div>

            <div className="bg-white rounded-3xl shadow-lg p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">
                        Data Pengguna
                    </h2>

                    <span className="px-4 py-2 rounded-full bg-rose-100 text-rose-700 text-sm font-semibold">
                        ISC Database
                    </span>
                </div>

                <DataUser />
            </div>
        </div>
    );
}