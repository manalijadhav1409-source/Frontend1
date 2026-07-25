import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="page-shell">
        <div className="container py-4 py-lg-5">
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}

export default MainLayout;