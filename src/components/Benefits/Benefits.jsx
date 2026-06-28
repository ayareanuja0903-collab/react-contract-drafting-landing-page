import benefits from "../../data/benefits";

export default function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">
          <span className="inline-flex items-center rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
            🎯 Student Benefits
          </span>

          <h2 className="mt-6 text-4xl md:text-5xl font-extrabold text-slate-900">
            Why
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Students Trust Us
            </span>
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-lg leading-8 text-slate-600">
            More than just a course. Gain expert mentorship, recognized
            certificates, career guidance, exclusive resources, and lifelong
            learning support.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >
                {/* Background Circle */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

                {/* Left Accent */}
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-blue-600 to-indigo-600 scale-y-0 origin-top transition-transform duration-500 group-hover:scale-y-100"></div>

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-2xl bg-blue-500 blur-xl opacity-20"></div>

                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 shadow-lg">
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>

                {/* Bottom Line */}
                <div className="mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-300 group-hover:w-24"></div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}