import testimonials from "../../data/testimonials";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-20">
          <span className="inline-flex rounded-full bg-blue-100 px-5 py-2 text-sm font-semibold text-blue-700">
           <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="#FACC15">
  <path d="M4 4h16v10H7l-3 3V4z"/>
</svg> Student Reviews
          </span>

          <h2 className="mt-6 text-5xl font-extrabold">
            What Our
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Learners Say
            </span>
          </h2>

          <p className="mt-5 max-w-3xl mx-auto text-lg text-slate-600">
            Thousands of learners have transformed their legal careers through
            practical contract drafting and expert mentorship.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="group rounded-3xl bg-white border border-slate-200 p-8 shadow-sm hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              {/* Quote */}
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600">
                <Quote className="h-7 w-7 text-white" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-5">
                {[...Array(item.rating)].map((_, index) => (
                  <Star
                    key={index}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="leading-7 text-slate-600">
                "{item.review}"
              </p>

              {/* User */}
              <div className="mt-8 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 rounded-full object-cover border-4 border-blue-100"
                />

                <div>
                  <h4 className="font-bold text-lg">{item.name}</h4>

                  <p className="text-sm text-slate-500">
                    {item.role}
                  </p>

                  <p className="text-sm text-blue-600">
                    {item.company}
                  </p>
                </div>
              </div>

              {/* Badge */}
              <div className="mt-6 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">
                ✓ {item.tag}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}