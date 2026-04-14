import Image from "next/image";
import Link from "next/link";
import Container from "../Container";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faInstagram,
  faYoutube,
  faPinterest,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { getCategories } from "@/lib/fetchApis";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Blogs", href: "/blogs" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "How to Order", href: "/contact-us" },
  { label: "Contact Us", href: "/contact-us" },
];

const customerCare = [
  { label: "FAQ", href: "/faq" },
  { label: "Exchange and Return", href: "/return-and-refund" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "#" },
];

const socialLinks = [
  { icon: faFacebook, color: "hover:text-blue-600", href: "https://www.facebook.com" },
  { icon: faInstagram, color: "hover:text-pink-600", href: "https://www.instagram.com" },
  { icon: faYoutube, color: "hover:text-red-600", href: "https://www.youtube.com" },
  { icon: faPinterest, color: "hover:text-red-700", href: "https://www.pinterest.com" },
];

export default async function Footer() {
  const productCategories = await getCategories("product_categories") || [];

  return (
    <footer className="bg-[#E8651D] text-white pt-16 pb-8 border-t border-gray-100">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

          {/* Brand Info */}
          <div className="lg:col-span-4">
            <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-[0.2em]">
              Master Lather
            </h3>
            <p className="text-white text-sm leading-relaxed mb-8 max-w-sm">
              Handcrafted with passion, our leather goods are designed to be your companions for a lifetime. Experience the legacy of authentic craftsmanship.
            </p>
            <div className="flex items-center gap-5">
              {socialLinks.map((social, idx) => (
                <Link
                  key={idx}
                  href={social.href}
                  target="_blank"
                  className={`${social.color} text-white transition-all hover:scale-125 duration-300`}
                >
                  <FontAwesomeIcon icon={social.icon} className="text-xl" />
                </Link>
              ))}
              <Link href="https://wa.me/" target="_blank" className="text-white hover:text-green-400 transition-all hover:scale-125">
                <FontAwesomeIcon icon={faWhatsapp} className="text-xl" />
              </Link>
            </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-2">
            <h4 className="font-black mb-6 text-xs uppercase tracking-[0.2em] text-white border-b border-white/20 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="text-sm text-white hover:text-white hover:translate-x-1 transition-all inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-black mb-6 text-xs uppercase tracking-[0.2em] text-white border-b border-white/20 pb-2">
              Customer Care
            </h4>
            <ul className="space-y-3">
              {customerCare.map((link, idx) => (
                <li key={idx}>
                  <Link href={link.href} className="text-sm text-gray-200 hover:text-white hover:translate-x-1 transition-all inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div className="lg:col-span-4">
            <h4 className="font-black mb-6 text-xs uppercase tracking-[0.2em] text-white border-b border-white/20 pb-2">
              Join Our Journey
            </h4>
            <p className="text-xs text-white mb-6 uppercase tracking-widest font-bold">Get updates on new drops & events.</p>
            <div className="flex items-center bg-white/10 backdrop-blur-sm p-1 rounded-sm border border-white/20">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent border-none focus:ring-0 text-sm text-white placeholder-white/40 flex-1 px-4 py-2"
              />
              <button className="bg-white text-[#666666] px-6 py-2 text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                Subscribe
              </button>
            </div>

            {/* <div className="mt-8 flex items-center gap-4">
              <Image
                src="/images/payments/ssl_payments.png"
                alt="Payment Methods"
                width={300}
                height={50}
                className="h-8 w-auto opacity-70 contrast-125 grayscale brightness-200"
              />
            </div> */}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold text-white uppercase tracking-[0.2em]">
            © 2026 Master Lather. Artisanal Excellence.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-[10px] font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-[0.2em]">Sitemap</Link>
            <Link href="#" className="text-[10px] font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-[0.2em]">Accessibility</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
