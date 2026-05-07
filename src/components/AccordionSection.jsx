import React, { useState } from "react";
import Accordion from "./Accordion";

export default function AccordionSection() {

  const [openIndex, setOpenIndex] = useState(null);

  const data = [
    {
      title: "What is React?",
      content: "React is a JavaScript library for building UI."
    },
    {
      title: "What is Tailwind?",
      content: "Tailwind is a utility-first CSS framework."
    },
    {
      title: "Why use React?",
      content: "Because it is fast and component-based."
    }
  ];

  return (
    <div className="max-w-2xl mx-auto mt-10 mb-10">

      {data.map((item, index) => (
        <Accordion
          key={index}
          title={item.title}
          content={item.content}
          isOpen={openIndex === index}
          onClick={() =>
            setOpenIndex(openIndex === index ? null : index)
          }
        />
      ))}

    </div>
  );
}