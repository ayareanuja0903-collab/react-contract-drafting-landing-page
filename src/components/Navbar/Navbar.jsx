import { Link } from "react-scroll";
import { FaArrowRight } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  const navItems = [
    "home",
    "highlights",
    "curriculum",
    "faculty",
    "benefits",
    "pricing",
    "faq",
    "contact",
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <h1 className="text-3xl font-bold text-blue-700">
          Lawctopus
        </h1>

        {/* Navigation */}
        <ul className="flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item}>
              <Link
                to={item}
                spy={true}
                smooth={true}
                offset={-80}
                duration={500}
                activeClass="active"
                className="nav-link cursor-pointer"
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Button */}
        <button className="group inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-indigo-600 hover:to-blue-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-2xl transition-all duration-300">
              Enroll Now
              <FaArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
      </div>
    </nav>
  );
};

export default Navbar;