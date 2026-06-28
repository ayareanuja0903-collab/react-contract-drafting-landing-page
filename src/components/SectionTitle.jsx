const SectionTitle = ({
  subtitle,
  title,
  description,
  align = "center",
}) => {
  const alignment = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  };

  return (
    <div className={`mb-12 ${alignment[align]}`}>
      {subtitle && (
        <p className="text-blue-600 font-semibold uppercase tracking-wider mb-2">
          {subtitle}
        </p>
      )}

      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;