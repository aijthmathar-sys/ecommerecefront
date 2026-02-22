import { Routes, Route,Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductList from "./pages/ProductList";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Payment from "./pages/Payment";
import OrderHistory from "./pages/OrderHistory";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import CategoryPage from "./pages/CategoeyPage";
import AdminDashboard from "./pages/AdminDashboard";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/payment" element={<Payment/>}/>
        <Route path="/orders" element={<OrderHistory/>} />
        <Route path="/register" element={<Register/>}/>
        <Route path="/forgot-password" element={<ForgotPassword/>}/>
        <Route path="/reset-password" element={<ResetPassword/>}/>
        <Route path="/category:category" element={<CategoryPage/>}/>
        <Route path="/products" element={<ProductList />} />
<Route path="/products/:category" element={<ProductList />} />
        <Route
  path="/admin"
  element={
    localStorage.getItem("role") === "ADMIN"
      ? <AdminDashboard />
      : <Navigate to="/login" />
  }
/>
      </Routes>
    </>
  );
}

export default App;