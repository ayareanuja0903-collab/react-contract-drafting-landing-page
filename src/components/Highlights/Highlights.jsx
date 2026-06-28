
import {
  FileText,
  MonitorPlay,
  Briefcase,
  Award,
  Users,
  Video,
} from "lucide-react";

const highlights = [
  {
    icon: FileText,
    title: "24+ Practical Contracts",
    description:
      "Master employment, NDA, vendor, partnership, shareholder and 20+ commercial agreements.",
  },
  {
    icon: MonitorPlay,
    title: "Live Interactive Classes",
    description:
      "Learn directly from experienced professionals through live online sessions.",
  },
  {
    icon: Briefcase,
    title: "Freelancing Guidance",
    description:
      "Discover how to find clients, price projects and build a successful freelance career.",
  },
  {
    icon: Award,
    title: "Industry Certificate",
    description:
      "Receive a recognized certificate to strengthen your CV and LinkedIn profile.",
  },
  {
    icon: Users,
    title: "Expert Mentorship",
    description:
      "Get personal guidance, doubt-solving sessions and assignment feedback.",
  },
  {
    icon: Video,
    title: "Lifetime Access",
    description:
      "Watch recordings anytime and revise every lesson whenever you need.",
  },
];

export default function Highlights() {
  return (
    <section id="highlights" className="py-24 bg-gradient-to-b from-white via-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">

          <span className="inline-flex items-center px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold shadow-lg">
            ⭐ Premium Course Features
          </span>

          <h2 className="text-5xl font-extrabold pt-10">
            Unlock the
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              {" "}Skills, Confidence & Career{" "}
            </span>
            to Succeed
          </h2>

            <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
              Learn professional contract drafting from experts, master 24+ real-world contracts,
              receive lifetime access, earn certificates, and confidently start freelancing.
            </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl bg-white p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
              >
                {/* Top Accent */}
                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600"></div>

                {/* Icon */}
                {/* <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-100 flex items-center justify-center mb-6 group-hover:scale-110 transition duration-300">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div> */}

                <div className="relative inline-flex mb-6">

                    <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 blur opacity-40"></div>

                    <div className="relative w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-xl">

                        <Icon className="w-8 h-8 text-blue-600"/>

                    </div>

                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-7">
                  {item.description}
                </p>

                {/* Learn More */}
                <div className="mt-6 flex items-center text-blue-600 font-semibold group-hover:gap-3 transition-all">
                  Learn More
                  <span>→</span>
                </div>

                {/* Background Decoration */}
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-blue-50 opacity-0 group-hover:opacity-100 transition duration-500"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}