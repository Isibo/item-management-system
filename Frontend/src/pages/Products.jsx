import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Products() {

    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await axios.get("http://localhost:5000/product");
            setProducts(res.data);
        } catch (err) {
            console.log(err);
        }
    };

    return (

        <div className="p-6">

            <div className="flex justify-between mb-5">

                <h1 className="text-3xl font-bold">
                    Products List
                </h1>

                <Link
                    to="/add-product"
                    className="bg-green-600 text-white px-4 py-2 rounded"
                >
                    + Add Product
                </Link>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {products.map((product) => (

                    <div
                        key={product.id}
                        className="border p-4 rounded shadow"
                    >

                        <h2 className="text-xl font-bold">
                            {product.name}
                        </h2>

                        <p>
                            Quantity: {product.quantity}
                        </p>

                    </div>

                ))}

            </div>

        </div>

    );
}

export default Products;