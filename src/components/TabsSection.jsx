import React, { useState } from "react";

export default function TabsSection() {
  const [activeTab, setActiveTab] = useState("about");

  return (
    <div className="max-w-3xl mx-auto mt-10 mb-10">

      {/* Tabs Buttons */}
      <div className="flex space-x-4 border-b pb-2">

        <button
          onClick={() => setActiveTab("about")}
          className={`px-4 py-2 ${
            activeTab === "about"
              ? "border-b-2 border-blue-600 font-bold"
              : ""
          }`}
        >
          About
        </button>

        <button
          onClick={() => setActiveTab("services")}
          className={`px-4 py-2 ${
            activeTab === "services"
              ? "border-b-2 border-blue-600 font-bold"
              : ""
          }`}
        >
          Services
        </button>

        <button
          onClick={() => setActiveTab("contact")}
          className={`px-4 py-2 ${
            activeTab === "contact"
              ? "border-b-2 border-blue-600 font-bold"
              : ""
          }`}
        >
          Contact
        </button>

      </div>

      {/* Content Area */}
      <div className="mt-6 p-4 bg-gray-100 rounded">

        {activeTab === "about" && (
          <p>We are a company building React apps 🚀</p>
        )}

        {activeTab === "services" && (
          <p>We provide web development services 💻</p>
        )}

        {activeTab === "contact" && (
          <p>Contact us at: support@example.com 📧</p>
        )}

      </div>

    </div>
  );
}