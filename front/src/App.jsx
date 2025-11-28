import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import MainLayout from "@/layout/Layout";

import Login from "@/pages/Login";
import Products from "@/pages/Products";
import Promotions from "@/pages/Promotions";
import NotFound from "@/pages/NotFound";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";

function App() {
  return (
    <Router>
      <Routes>
        {/* LOGIN — sem layout */}
        <Route path="/login" element={<Login />} />

        {/* ROTAS COM LAYOUT */}
        <Route path="/" element={<MainLayout />}>
        
          <Route index element={<Products />} />

          <Route path="produtos" element={<Products />} />

          <Route path="promocoes" element={<Promotions />} />

          <Route path="/usuarios" element={<Users />} />

          <Route path="/usuarios/:id" element={<UserDetails />} />

          {/* 404 dentro do layout */}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
