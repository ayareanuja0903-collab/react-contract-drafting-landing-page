import {
  FaArrowRight,
  FaCheckCircle,
  FaShieldAlt,
} from "react-icons/fa";

const features = [
  "54+ Live Interactive Classes",
  "Lifetime Access to Recordings",
  "Certificate of Completion",
  "Live Mentor Support",
];

const Price = () => {
  return (
    <section
      id="pricing"
      className="py-24 bg-gradient-to-br from-violet-50 via-fuchsia-50 to-purple-100"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}

        <div className="text-center mb-16">
          <span className="inline-flex items-center rounded-full bg-fuchsia-600 text-white px-5 py-2 text-sm font-semibold shadow-md">
            ✨ Limited Time Offer
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-violet-900">
            Choose Your Future Today
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-violet-700 text-lg">
            Learn practical contract drafting with expert mentors,
            real-world assignments, lifetime access, and career guidance.
          </p>
        </div>

        {/* Pricing Card */}

        <div className="max-w-md mx-auto">
          <div className="relative rounded-3xl bg-white shadow-[0_20px_60px_rgba(124,58,237,0.18)] overflow-hidden border border-violet-100">

            {/* Badge */}

            <div className="absolute top-5 right-5">
              <span className="bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white px-4 py-2 rounded-full text-xs font-bold">
                ⭐ MOST POPULAR
              </span>
            </div>

            {/* Offer Banner */}

            <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white py-4 text-center font-bold">
              Save 60% • Offer Ends Soon
            </div>

            <div className="p-10">

              <h3 className="text-3xl font-bold text-center text-violet-900">
                Professional Plan
              </h3>

              <p className="text-center text-gray-500 mt-2">
                Lifetime Access • Live Classes
              </p>

              {/* Price */}

              <div className="text-center mt-8">
                <p className="text-gray-400 line-through text-2xl">
                  ₹24,999
                </p>

                <h2 className="text-6xl font-extrabold text-fuchsia-600 mt-2">
                  ₹9,999
                </h2>

                <span className="inline-block mt-4 px-5 py-2 rounded-full bg-green-100 text-green-700 font-semibold">
                  Save ₹15,000
                </span>
              </div>

              {/* Features */}

              <div className="mt-10 space-y-4">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-xl bg-violet-50 px-5 py-4 hover:bg-violet-100 transition"
                  >
                    <FaCheckCircle className="text-violet-600 text-lg" />

                    <span className="text-gray-700 font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              {/* Button */}

              <button className="mt-10 w-full rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-4 text-lg font-bold text-white shadow-lg transition duration-300 hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-3">
                Enroll Now
                <FaArrowRight />
              </button>

              {/* Footer */}

              <div className="mt-8 flex items-center justify-center gap-2 text-violet-700 font-medium">
                <FaShieldAlt />
                <span>100% Secure One-Time Payment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Price;