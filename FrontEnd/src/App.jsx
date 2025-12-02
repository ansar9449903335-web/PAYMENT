import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import ProductList from "./Components/ProductList";
import Cart from "./Components/Cart";
import Success from "./Components/Success";
import AdminAddProduct from "./Components/AdminAddProduct";
import AdminLogin from './Components/AdminLogin'
import { CartProvider } from "./Context/CartContext";



function App() {
    const [isAdmin, setIsAdmin] = useState(false);

    //check if the admin token exists in localStorage on initial load
useEffect(() => {
    if (localStorage.getItem('adminToken')) {
        setIsAdmin(true);
    }
}, []);
 

    return (
        <CartProvider>
                <div>
                    <Routes>

                    {/* USER SIDE */}
                    <Route
                    path="/"
                    element={
                        <>
                        <ProductList />
                        <Cart/>
                        </>
                    }
                    />

                    <Route path="/success" element={<Success />} />

                    {/* ADMMIN SIDE */}
                    <Route
                    path="/admin"
                    element={<AdminLogin  />}
                    />

                    <Route
                    path="/admin/addProduct"
                    element={
                        isAdmin ? (
                            <AdminAddProduct />
                        ) : (
                            <Navigate to="/admin" replace />
                        )
                        }
                    />
                    </Routes>
                </div>
        </CartProvider>
    );
}

export default App