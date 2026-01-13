import { Link, Outlet } from "@remix-run/react";
import { useEffect } from "react";
import { gsap } from "gsap";

const Nav = () => {
  useEffect(() => {
    const tl = gsap.timeline({ yoyo: true, repeat: 1 });

    // تحريك "nav"
    tl.fromTo("nav", { opacity: 0.7 }, { duration: 1, opacity: 1 }, 0)
      // تحريك "ul"
      .fromTo(
        "ul",
        {
          boxShadow: "0px 0px 0px transparent",
          pointerEvents: "auto",
        },
        {
          duration: 2,
          boxShadow: "20px 20px 10px #333333",
          borderRadius: "40px",
          pointerEvents: "none",
        },
        0
      )
      // تحريك "li"
      .fromTo(
        "li",
        {
          scale: 1,
          pointerEvents: "auto",
          color: "#ffffff",
        },
        {
          duration: 1,
          scale: 1.5,
          color: "blue",
          // pointerEvents: "none",
          lazy: true,
          stagger: {
            each: 0.3,
            from: "edges",
            ease: "elastic",
          },
        },
        0.5
      );
  }, []);

  return (
    <>
      <nav className="bg-gray-300 sticky top-0 left-0 right-0 z-50">
        <ul className="flex justify-between text-white rounded-sm p-7 bg-blue-300 opacity-70">
          <li>
            <Link
              className="p-7 rounded-lg hover:bg-red-500 hover:cursor-pointer"
              to="/html"
              style={{
                boxShadow: "none",
                transition: "1s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = "20px 20px 10px #333333")
              }
              onMouseLeave={(e) => (
                (e.currentTarget.style.boxShadow = "none"),
                (e.currentTarget.style.transition = "0.3s ease 0s")
              )}
            >
              HTML
            </Link>
          </li>
          <li>
            <Link
              className="p-7 rounded-lg hover:bg-blue-600 hover:cursor-pointer"
              to="/css"
              style={{
                boxShadow: "none",
                transition: "1s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = "20px 20px 10px #333333")
              }
              onMouseLeave={(e) => (
                (e.currentTarget.style.boxShadow = "none"),
                (e.currentTarget.style.transition = "0.3s ease 0s")
              )}
            >
              CSS
            </Link>
          </li>
          <li>
            <Link
              className="p-7 rounded-lg hover:bg-yellow-400 hover:cursor-pointer"
              to="/js"
              style={{
                boxShadow: "none",
                transition: "1s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = "20px 20px 10px #333333")
              }
              onMouseLeave={(e) => (
                (e.currentTarget.style.boxShadow = "none"),
                (e.currentTarget.style.transition = "0.3s ease 0s")
              )}
            >
              JS
            </Link>
          </li>
        </ul>
      </nav>
      <Outlet />
    </>
  );
};

export default Nav;
