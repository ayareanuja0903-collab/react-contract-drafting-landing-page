import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import useScroll from "../../hooks/useScroll";
import Button from "../Button";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Highlights", href: "#highlights" },
  { name: "Curriculum", href: "#curriculum" },
  { name: "Faculty", href: "#faculty" },
  { name: "Benefits", href: "#benefits"},
  { name: "Pricing", href: "#pricing" },
  { name: "FAQ", href: "#faqs" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const { isScrolled } = useScroll();
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold text-blue-700"
        >
          Lawctopus
        </a>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="font-medium text-gray-700 hover:text-blue-600 transition"
            >
              {item.name}
            </a>
          ))}

          <a href="#pricing">
            <Button>Enroll Now</Button>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="lg:hidden text-3xl text-gray-700"
        >
          {mobileMenu ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="lg:hidden bg-white shadow-lg">
          <nav className="flex flex-col gap-5 p-6">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenu(false)}
                className="font-medium text-gray-700 hover:text-blue-600 transition"
              >
                {item.name}
              </a>
            ))}

            <a
              href="#pricing"
              onClick={() => setMobileMenu(false)}
            >
              <Button className="w-full">
                Enroll Now
              </Button>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;