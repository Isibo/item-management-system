function ProductCard({ product }) {

    return (

        <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition">

            <img
                src={product.image}
                className="w-full h-52 object-cover"
            />

            <div className="p-4">

                <h2 className="text-xl font-bold">
                    {product.name}
                </h2>

                <p className="text-gray-500">
                    Quantity: {product.quantity}
                </p>

                <button
                    className="bg-blue-600 text-white mt-4 px-4 py-2 rounded"
                >
                    Add to Cart
                </button>

            </div>

        </div>

    );
}

export default ProductCard;