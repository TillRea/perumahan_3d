import { createBrowserRouter, Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingWhatsApp from '../components/layout/FloatingWhatsApp';
import HomePage from '../pages/HomePage';
import HouseTypesPage from '../pages/HouseTypesPage';
import Tour3DPage from '../pages/Tour3DPage';
import SitePlanPage from '../pages/SitePlanPage';
import KPRPage from '../pages/KPRPage';
import GalleryPage from '../pages/GalleryPage';
import ContactPage from '../pages/ContactPage';

const RootLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/tipe-rumah', element: <HouseTypesPage /> },
      { path: '/tour-3d', element: <Tour3DPage /> },
      { path: '/site-plan', element: <SitePlanPage /> },
      { path: '/kpr', element: <KPRPage /> },
      { path: '/galeri', element: <GalleryPage /> },
      { path: '/kontak', element: <ContactPage /> },
    ],
  },
]);
