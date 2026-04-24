import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "../";

function Footer() {
  const footerLinks = [
    { name: "Home", path: "/" },
    { name: "About us", path: "/about" },
    { name: "Contact us", path: "/contact" },
    { name: "Privacy Policy", path: "/privacy" },
  ];
  return (
    <footer className="px-6 md:px-16  lg:px-24 xl:px-32 pt-8 text-gray-600">
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-y border-gray-500/30 py-6 md:gap-x-30 lg:gap-x-40">
        <div className="md:max-w-80">
          <Logo />
          <p className="mt-6 text-sm">
            Sharing stories, ideas, and insights on technology, design, and
            everyday learning. Stay curious, keep exploring.
          </p>
        </div>
        <div className="flex-1 flex-wrap md:flex-nowrap flex items-start lg:justify-start lg:gap-x-25 gap-7">
          <div className="text-left">
            <h2 className="font-semibold mb-2 text-gray-800">Company</h2>
            <ul className="text-sm space-y-1 gap-1">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="hover:text-black transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-semibold mb-5 text-gray-800">Get in touch</h2>
            <div className="text-sm space-y-2">
              <p>
                {" "}
                <a href="tel:+12124567890">+91-977-360-3599</a>
              </p>
              <p>
                <a href="mailto:contact@example.com">tanve2603@gmail.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>
      <p className="pt-4 text-left  text-xs md:text-sm pb-5">
        Copyright {new Date().getFullYear()} ©{" "}
        <a href="#">BrandName</a>. All Right Reserved.
      </p>
    </footer>
  );
}

export default Footer;
