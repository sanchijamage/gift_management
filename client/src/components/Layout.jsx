import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import CategoryStrip from './CategoryStrip';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <CategoryStrip />
      <main className="container-max py-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;

