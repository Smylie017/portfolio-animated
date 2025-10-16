import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import './footer.css';
gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const el = footerRef.current;

    // Kill any existing animations (for React Strict Mode)
    gsap.killTweensOf(el.querySelectorAll(".footer-item"));

    // Scroll-triggered animation
    gsap.fromTo(
      el.querySelectorAll(".footer-item"),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-gray-900 text-gray-300 py-12 px-6 text-center flex flex-col items-center gap-4"
    >
      <h2 className="text-2xl font-semibold footer-item">
        Let’s connect and build something great 🚀
      </h2>

      <p className="footer-item">
        Designed & Built with ❤️ by <span className="text-white">Smylie</span>
      </p>

      <div className="flex gap-8 mt-4 footer-item">
        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
          className="text-3xl hover:text-white transition-colors"
        >
          <FaGithub />
        </a>
        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noreferrer"
          className="text-3xl hover:text-blue-400 transition-colors"
        >
          <FaLinkedin />
        </a>
      </div>

      <p className="text-sm text-gray-500 mt-6 footer-item">
        © {new Date().getFullYear()} All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
