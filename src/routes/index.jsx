import { createBrowserRouter, Navigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import App from "../App";
import Template from "../Template";
import CategoryComp from "../components/CategoryComp";
import Courts from "../Courts/Courts";
import Booking from "../booking&payment/Booking";
import Payments from "../booking&payment/Payments";
import Detail from "../booking&payment/Detail";
import Login from "../pages/Login";
import Register from "../pages/Register";
import RiwayatTransaksi from "../booking&payment/RiwayatTransaksi";
import Profile from "../components/Profile";

// Admin 
import DashboardAdmin from "../admin/Dashboard";
import AdminCategory from "../admin/category/AdminCategory";
import Create from "../admin/category/Create";
import Update from "../admin/category/Update";
import AdminCourt from "../admin/court/AdminCourt";
import UpdateCourt from "../admin/court/UpdateCourt";
import CreateCourt from "../admin/court/CreateCourt";
import ConfBooking from "../admin/ConfBooking";

const ProteksiUser = ({ children }) => {
    const { user } = useContext(AuthContext);
    if (!user) return <Navigate to="/login" replace />;
    if (user.role === 'admin') return <Navigate to="/admin/dashboard" replace />;
    return children;
};

const ProteksiAdmin = ({ children }) => {
    const { user } = useContext(AuthContext);
    if (!user) return <Navigate to="/login" replace />;
    if (user.role !== 'admin') return <Navigate to="/category" replace />; 
    return children;
};

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />, 
        children: [
            { path: "/", element: <App /> },
            { path: "/login", element: <Login /> },
            { path: "/register", element: <Register />},
            { path: "/category", element: <CategoryComp /> },
            { path: "/courts/:id", element: <Courts /> },
            { path: "/booking", element: <ProteksiUser><Booking /></ProteksiUser> },
            { path: "/payment", element: <ProteksiUser><Payments /></ProteksiUser> },
            { path: "/Detail", element: <ProteksiUser><Detail /></ProteksiUser> },
            { path: "/RiwayatTransaksi", element: <ProteksiUser><RiwayatTransaksi/></ProteksiUser>},
            { path: "/Profile", element: <ProteksiUser><Profile/></ProteksiUser>},

            { path: "/admin/dashboard", element: <ProteksiAdmin><DashboardAdmin /></ProteksiAdmin> },
            { path: "/adminCategory", element: <ProteksiAdmin><AdminCategory /></ProteksiAdmin> },
            { path: "/Create", element: <ProteksiAdmin><Create /></ProteksiAdmin> },
            { path: "/Update/:id", element: <ProteksiAdmin><Update /></ProteksiAdmin> },
            { path: "/AdminCourt", element: <ProteksiAdmin><AdminCourt /></ProteksiAdmin> },
            { path: "/UpdateCourt/:id", element: <ProteksiAdmin><UpdateCourt /></ProteksiAdmin> },
            { path: "/CreateCourt", element: <ProteksiAdmin><CreateCourt /></ProteksiAdmin> },
            { path: "/ConfBooking", element: <ProteksiAdmin><ConfBooking /></ProteksiAdmin> }
        ]
    },
    { path: "*", element: <Navigate to="/" replace /> }
]);