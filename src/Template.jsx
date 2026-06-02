import { Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "./contexts/AuthContext"; // Sesuaikan path context abang
import NavbarComp from "./components/NavbarComp";

export default function Template() {
    const { user } = useContext(AuthContext);
    const isAdmin = user && user.role === 'admin';

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {!isAdmin && <div className='w-full bg-rose-800'></div>}

            <NavbarComp />

            <div className={`flex-1 transition-all duration-300 ${isAdmin ? 'pl-64 pt-8 px-6 pb-12' : 'w-full'}`}>
                <Outlet />
            </div>
        </div>
    );
}