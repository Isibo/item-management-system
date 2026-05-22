import { useState, useContext } from "react";

import axios from "axios";

import { AuthContext } from "../context/AuthContext";

import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const { login } = useContext(AuthContext);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        try {

            const res = await axios.post(
                "http://localhost:5000/login",
                {
                    email,
                    password
                }
            );

            console.log(res.data);

            login(res.data);

            navigate("/products");

        } catch (err) {

            console.log(err);

            setError(
                err.response?.data?.message ||
                "Login failed"
            );

        }

    };

    return (

        <div className="min-h-screen flex justify-center items-center bg-gray-100">

            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-lg w-96"
            >

                <h1 className="text-3xl font-bold mb-5">
                    Login
                </h1>

                {error && (

                    <p className="text-red-500 mb-4">
                        {error}
                    </p>

                )}

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full border p-3 mb-4 rounded"
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full border p-3 mb-4 rounded"
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    className="bg-blue-600 text-white w-full p-3 rounded"
                >
                    Login
                </button>

            </form>

        </div>

    );
}

export default Login;