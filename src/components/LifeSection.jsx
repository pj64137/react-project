import React from "react";

export default function LifeSection() {

  const points = [
    {
      icon: "https://www.kumarrealty.in/uat/wp-content/uploads/2026/04/fi_6676678-4.svg",
      text: "Ownership and accountability"
    },
    {
      icon: "https://www.kumarrealty.in/uat/wp-content/uploads/2026/04/fi_6676678-5.svg",
      text: "Clear communication"
    },
    {
      icon: "https://www.kumarrealty.in/uat/wp-content/uploads/2026/04/fi_3114735-1.svg",
      text: "Ethical business practices"
    },
    {
      icon: "https://www.kumarrealty.in/uat/wp-content/uploads/2026/04/fi_6676678-6.svg",
      text: "Performance recognition"
    },
    {
      icon: "https://www.kumarrealty.in/uat/wp-content/uploads/2026/04/fi_6676678-7.svg",
      text: "Long term professional development"
    }
  ];

  return (
    <section className="bg-gray-100 py-12">

      <div className="max-w-6xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-blue-600 uppercase">
            Life at Kumar Realty
          </h2>

          <p className="mt-3 max-w-3xl mx-auto text-gray-600">
            Every role at Kumar Realty contributes to something lasting.
            Whether in project execution, architecture, finance, sales,
            marketing or customer relationship management, each team member
            plays a vital role in delivering excellence.
          </p>
        </div>

        {/* Content Row */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          {/* Image */}
          <div>
            <img
              src="https://www.kumarrealty.in/uat/wp-content/uploads/2026/04/Rectangle-194.webp"
              alt="Life at Kumar"
              className="w-full rounded-lg"
            />
          </div>

          {/* Points */}
          <div>

            <h4 className="text-xl font-semibold mb-4 text-left">
              We Believe In
            </h4>

            <div className="space-y-4">

              {points.map((item, index) => (
                <div key={index} className="flex items-center gap-3">

                  <img
                    src={item.icon}
                    alt="icon"
                    className="w-6 h-6"
                  />

                  <p className="text-gray-700">
                    {item.text}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}