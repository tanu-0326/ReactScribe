import React, { useState } from "react";

import { Container, Logo, LogoutBtn, ButtonSvg } from "../";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const authStatus = useSelector((state) => state.auth.status);

  const navigate = useNavigate();
  const navItems = [
    {
      name: "Home",
      path: "/",
      active: true,
    },
    {
      name: "My Posts",
      path: "/my-posts",
      active: authStatus,
    },
    {
      name: "Blogs",
      path: "/blog",
      active: true,
    },
    {
      name: "Add Post",
      path: "/add-posts",
      active: authStatus,
    },
    {
      name: "About Us",
      path: "/about",
      active: !authStatus,
    },
    {
      name: "Sign Up",
      path: "/signup",
      active: !authStatus,
    },
  ];


  const visibleItem = navItems.filter((item) => item.active);

  const activeIndex = visibleItem.findIndex(
    (item) => item.path === location.pathname,
  );

  return (
    <div className="flex justify-center items-center w-full">
      <nav className="bg-(--color-secondary) px-6  md:px-auto lg:px-24 py-2 md:py-4 mt-3 flex items-center justify-between relative border-transparent rounded-2xl">
        <Link to="/">
          <Logo />
        </Link>

        {/* visibility :  md-screen*/}
        <div role="navigation"
         className="relative hidden md:flex items-center bg-(--color-accent) border border-zinc-200 rounded-full px-1 py-1 mx-2">
          {activeIndex >= 0 ? (
            <div
              className="absolute left-1 top-1 bottom-1 bg-white border border-zinc-200 rounded-full transition-all duration-300 ease-in-out"
              style={{
                width: `${(100 / visibleItem.length) - 0.5}%`,
                transform: `translateX(${activeIndex * 100}%)`,
              }}
            ></div>
          ) : (
            ""
          )}
          {navItems.map((navItem) =>
            navItem.active ? (
              <Link to={navItem.path}
                key={navItem.name}
                className="relative z-10 min-w-[110px] text-center px-3 py-1.5 rounded-full text-sm cursor-pointer whitespace-nowrap"
              >
                {navItem.name}
              </Link>
            ) : null,
          )}
        </div>

        {
              !authStatus && (
                <ButtonSvg onClick={() => navigate('/login')} className="hidden md:flex" >Login</ButtonSvg>
              )
              
            }

        {authStatus && <LogoutBtn className="hidden" />}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 cursor-pointer bg-transparent border-0 p-1"
          aria-label="Navigation Menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span
            className={`block w-6 h-0.5 bg-(--color-primary)  transition-transform ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-(--color-primary) transition-opacity ${menuOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`block w-6 h-0.5 bg-(--color-primary) transition-transform ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
          ></span>
        </button>

        {menuOpen && (
          <div
            id="mobile-menu"
            role="menu"
           className="small-navbar absolute top-full left-0 w-full bg-[#D0B8A8] border-t rounded-2xl border-zinc-200 flex flex-col p-3 gap-1 md:hidden z-50">
            {navItems.map((navItem) =>
              navItem.active ? (
                <span role="menuitem"
                  tabIndex={0}
                  key={navItem.name}
                  onClick={() => {
                    setMenuOpen(!menuOpen);
                    navigate(navItem.path);
                  }}
                  onKeyDown={(e) => {
                    if(e.key === "Enter"){
                      setMenuOpen(!menuOpen);
                      navigate(navItem.path);
                    }
                  }}
                  className={`px-4 py-2.5 rounded-lg text-sm
                                                         ${
                                                           navItem.path ===
                                                           location.pathname
                                                             ? "bg-zinc-200 font-medium text-zinc-800"
                                                             : "text-zinc-700 hover:bg-zinc-50"
                                                         }
                                                       `}
                >
                  {navItem.name}
                </span>
              ) : null,
            )}

            {
              !authStatus && (
                <ButtonSvg onClick={() => {setMenuOpen(!menuOpen);
                    navigate('/login');}}>Login</ButtonSvg>
              )
              
            }

            {authStatus && <LogoutBtn className="flex" />}
          </div>
        )}
      </nav>
    </div>
  );
}

export default Header;
