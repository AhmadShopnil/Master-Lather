





import Navbar from "../components/Common/Header/Navbar";
import Footer from "../components/Common/Footer/Footer";


export const metadata = {
  title: "Master Lather | Premium Leather Goods",
  description: "Discover premium handcrafted leather bags, wallets, shoes & accessories.",
};

export default function CommonLayout({ children }) {
  return (
    <div>
      <div className="sticky top-0 z-40">
        <Navbar />
      </div>
      {children}
      <Footer />
    </div>
  );
}
