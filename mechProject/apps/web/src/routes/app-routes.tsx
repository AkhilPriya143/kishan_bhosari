import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/home.page';
import Login from '../pages/login.page';
import Signup from '../pages/signup.page';
import AboutPage from '../pages/about.page';
import AppsPage from '../pages/Apps.page';
import InvoicePage from '../pages/invoice.page';

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/apps" element={<AppsPage />} />
      <Route path="/apps/invoice" element={<InvoicePage />} />
    </Routes>
  );
}
