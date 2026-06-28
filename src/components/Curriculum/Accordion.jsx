import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";;

import useAccordion from "../../hooks/useAccordion";

const Accordion = ({ items = [] }) => {
  const { activeIndex, toggleAccordion } = useAccordion();

  return (
    <div>
      {items.map((item, index) => (
        <div key={index} className="border rounded-lg mb-3">
          <button
            onClick={() => toggleAccordion(index)}
            className="w-full p-4 text-left font-semibold"
          >
            {item.title}
          </button>

          {activeIndex === index && (
            <div className="p-4 border-t">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;