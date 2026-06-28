const Card = ({
  children,
  className = "",
  hover = true,
  padding = "p-6",
}) => {
  return (
    <div
      className={`
        bg-white
        rounded-2xl
        shadow-md
        border
        border-gray-200
        ${padding}
        ${
          hover
            ? "hover:shadow-xl hover:-translate-y-1 transition duration-300"
            : ""
        }
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;