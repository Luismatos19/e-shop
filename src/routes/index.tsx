import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductDetailsPage from "../pages/ProductDetails";
import TrasacionsTablePage from "../pages/TrasacionsTable";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductDetailsPage />} />
        <Route path="/transactions" element={<TrasacionsTablePage />} />
      </Routes>
    </BrowserRouter>
  );
}
