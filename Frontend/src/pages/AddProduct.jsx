import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddProduct() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        quantity: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post("http://localhost:5000/product", form);

            alert("Product added successfully");

            navigate("/products");

        } catch (err) {
            console.log(err);
        }
    };

    return (

        <div className="min-h-screen flex justify-center items-center">

            <form
                onSubmit={handleSubmit}
                className="bg-white shadow p-6 rounded w-96"
            >

                <h2 className="text-2xl font-bold mb-4">
                    Add Product
                </h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Product name"
                    className="w-full border p-2 mb-3"
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="quantity"
                    placeholder="Quantity"
                    className="w-full border p-2 mb-3"
                    onChange={handleChange}
                />

                <button className="bg-blue-600 text-white w-full p-2">
                    Add Product
                </button>

            </form>

        </div>

    );
}

export default AddProduct;