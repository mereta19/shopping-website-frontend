import { Route, Routes } from "react-router-dom";
import SignUp from "./components/Pages/SignUpPage/SignUp.jsx";
import Login from "./components/Pages/LoginPage/Login.jsx";
import Home from "./components/Pages/HomePage/Home.jsx";
import { AuthProvider } from "./components/context/AuthProvider.jsx";
import FavoritePage from "./components/Pages/FavoritesPage/FavoritePage.jsx";
import Navbar from "./components/features/Navbar/Navbar.jsx";
import OrderListPage from "./components/Pages/OrderListPage/OrderListPage.jsx";
import OrderProcessPage from "./components/Pages/OrderProcessPage/OrderProcessPage.jsx";
import OrderDetailsPage from "./components/Pages/OrderDetailsPage/OrderDetailsPage.jsx";

function App() {
  return (
    <>
      <AuthProvider>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/login" element={<Login />} />
            <Route path="/favoritePage" element={<FavoritePage />} />
            <Route path="/orderList" element={<OrderListPage />} />
            <Route path="/orderProcess" element={<OrderProcessPage />} />
            <Route path="/orderDetails/:id" element={<OrderDetailsPage />} />
          </Routes>
        </div>
      </AuthProvider>
    </>
  );
}

export default App;
