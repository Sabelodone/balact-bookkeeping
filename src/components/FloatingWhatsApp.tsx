"use client";

import React from "react";

type Props = {
  phone?: string; // E.164 without plus, e.g. "27767511548"
  message?: string;
};

const FloatingWhatsApp: React.FC<Props> = ({
  phone = "+27767511548",
  message = "Hi! I found you on the Balact website and would like to enquire about your services.",
}) => {
  // Build wa.me URL with encoded message
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed right-5 bottom-5 z-50 inline-flex items-center justify-center rounded-full shadow-lg
                 bg-[#25D366] hover:bg-[#20b85a] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#128C7E]
                 w-14 h-14 transition transform hover:-translate-y-1"
      // hide on print
      style={{ WebkitPrintColorAdjust: "exact", printColorAdjust: "exact" }}
    >
      {/* WhatsApp SVG (white icon) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-7 h-7"
        viewBox="0 0 24 24"
        role="img"
        aria-hidden="true"
        fill="white"
      >
        <path d="M20.52 3.48A11.91 11.91 0 0012 .5C6.21.5 1.5 5.21 1.5 11c0 1.95.5 3.86 1.46 5.56L.5 23.5l6.98-1.79A11.44 11.44 0 0012 22.5c5.79 0 10.5-4.71 10.5-10.5 0-3.02-1.18-5.86-3.98-7.52zM12 20.5c-1.34 0-2.65-.33-3.82-.96l-.27-.16-4.16 1.07 1.12-3.85-.18-.32A8.8 8.8 0 013 11c0-4.97 4.03-9 9-9 2.4 0 4.63.93 6.31 2.62A8.93 8.93 0 0121 11c0 4.97-4.03 9-9 9z" />
        <path d="M17.53 14.1c-.29-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.2.29-.77.95-.94 1.15-.17.21-.34.24-.63.08-.29-.15-1.22-.45-2.32-1.44-.86-.77-1.44-1.72-1.61-2-.17-.29-.02-.45.13-.6.13-.13.29-.34.43-.51.14-.17.18-.29.29-.48.1-.2.05-.37-.03-.52-.08-.15-.66-1.55-.9-2.12-.24-.56-.48-.48-.66-.49-.17-.01-.36-.01-.55-.01-.19 0-.5.07-.77.34-.27.27-1.02 1-.97 2.45.05 1.45 1.05 2.85 1.2 3.05.15.2 2.06 3.3 4.99 4.62 2.93 1.31 2.93.87 3.45.81.52-.06 1.7-.69 1.94-1.36.24-.67.24-1.25.17-1.36-.07-.11-.27-.17-.56-.32z" />
      </svg>
    </a>
  );
};

export default FloatingWhatsApp;
