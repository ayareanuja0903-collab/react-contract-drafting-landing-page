import { useState } from "react";

const useAccordion = (defaultIndex = null) => {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);

  const toggleAccordion = (index) => {
    setActiveIndex((prevIndex) =>
      prevIndex === index ? null : index
    );
  };

  return {
    activeIndex,
    toggleAccordion,
  };
};

export default useAccordion;