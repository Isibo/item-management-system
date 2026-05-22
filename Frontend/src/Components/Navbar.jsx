import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {

    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (

        <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">

            {/* LEFT SIDE */}
            <div className="text-2xl font-bold">
                Item System
            </div>

            {/* MIDDLE LINKS */}
            <div className="space-x-6">

                <Link to="/" className="hover:underline">
                    Login
                </Link>

                <Link to="/register" className="hover:underline">
                    Register
                </Link>

                <Link to="/products" className="hover:underline">
                    Products
                </Link>

                <Link to="/cart" className="hover:underline">
                    Cart
                </Link>

                <Link to="/add-product" className="hover:underline">
                   Add Product
                 </Link>



            </div>

            {/* RIGHT SIDE */}
            <div>

                {user ? (

                    <button
                        onClick={handleLogout}
                        className="bg-red-500 px-4 py-2 rounded"
                    >
                        Logout
                    </button>

                ) : (

                    <span className="text-sm">
                        Not logged in
                    </span>

                )}

            </div>

        </nav>

    );
}

export default Navbar;