import React from "react";

export default function Accordion({ title, content, isOpen, onClick }) {
  return (
    <div className="border rounded-lg mb-3 bg-white shadow-sm overflow-hidden">

      <button
        onClick={onClick}
        className="w-full text-left p-4 font-semibold flex justify-between items-center"
      >
        {title}

        <span className="text-xl">
          {isOpen ? "−" : "+"}
        </span>
      </button>

      {/* Smooth animation */}
      <div
        className={`px-4 text-gray-600 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? "max-h-40 py-3" : "max-h-0 py-0"
        }`}
      >
        {content}
      </div>

    </div>
  );
}