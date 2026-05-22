import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import Cart from "./pages/Cart";

import ProtectedRoute from "./components/ProtectedRoute";

import AddProduct from "./pages/AddProduct";

function App() {

  return (

    <BrowserRouter>

      {/* NAVBAR ALWAYS SHOWS */}
      <Navbar />

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <Products />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />

<Route 
path="/add-product" 
element={<AddProduct />} />

      </Routes>

    </BrowserRouter>

  );
}

export default App;