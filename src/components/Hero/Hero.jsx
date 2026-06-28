// Hero.jsx
import {
  Flame,
  GraduationCap,
  CircleCheck,
  Clock3,
  ShieldCheck,
  ArrowRight,
  Radio,
  Award,
} from "lucide-react";

const features = [
  { icon: Radio, title: "Live Sessions", desc: "Interactive & Engaging" },
  { icon: ShieldCheck, title: "Expert Mentorship", desc: "Learn from Industry Experts" },
  { icon: Clock3, title: "Lifetime Access", desc: "Learn Anytime, Anywhere" },
  { icon: Award, title: "Industry Certificate", desc: "Industry Recognized" },
];

const Benefit = ({ text }) => (
  <div className="flex items-center gap-3">
    <CircleCheck className="w-5 h-5 text-blue-600" />
    <span>{text}</span>
  </div>
);

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-gradient-to-r from-[#071B5C] via-[#173DB7] to-[#5826D8]">
      <div className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-blue-500/20 blur-[120px]" />
      <div className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-purple-500/20 blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-20 grid lg:grid-cols-2 gap-16 items-center min-h-screen">
        <div>
          <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur text-white font-semibold">
           ⚡ LIMITED TIME OFFER
          </span>

          <h1 className="mt-8 text-5xl xsm:text-7xl font-extrabold text-white leading-tight">
            Invest in Your Future.<br />
            <span className="bg-gradient-to-r from-blue-300 via-cyan-300 to-purple-300 bg-clip-text text-transparent">
              Enroll Today!
            </span>
          </h1>

          <p className="mt-8 text-xl text-blue-100 leading-9 max-w-xl">
            Invest in your legal career and gain practical contract drafting skills with lifetime access, expert mentorship and freelancing guidance.
          </p>

          <div className="mt-14 overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {features.map(({icon:Icon,title,desc},i)=>(
                <div key={i} className={`group flex text-left gap-2`}>
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600">
                    <Icon className="h-7 w-7 text-white"/>
                  </div>
                  <h6 className="text-white">{title}</h6>
                  {/* <p className="mt-2 text-sm text-blue-100">{desc}</p> */}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 bg-white/10 backdrop-blur rounded-2xl border border-white/10 p-2 flex items-center gap-6">

            <div className="flex -space-x-3">

              <img
                src="https://i.pravatar.cc/50?img=1"
                className="w-12 h-12 rounded-full border-2 border-white"
              />

              <img
                src="https://i.pravatar.cc/50?img=2"
                className="w-12 h-12 rounded-full border-2 border-white"
              />

              <img
                src="https://i.pravatar.cc/50?img=3"
                className="w-12 h-12 rounded-full border-2 border-white"
              />

            </div>

            <div>

              <p className="text-yellow-400 text-xl">
                ★★★★★
              </p>

              <p className="text-white">
                Trusted by 5,000+ learners
              </p>

            </div>

          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="w-full max-w-md rounded-[32px] bg-white overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.35)]">
            <div className="bg-yellow-400 py-4 text-center font-bold">🔥 Save 60% • Limited Seats Available</div>
            <div className="p-10">
              <div className="flex justify-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                  <GraduationCap className="text-white w-10 h-10"/>
                </div>
              </div>
              <h2 className="text-4xl font-bold text-center mt-8">Expert Level Course</h2>
              <p className="text-center text-gray-500 mt-2">Master Contract Drafting & Freelancing</p>
              <div className="text-center mt-8">
                <p className="line-through text-2xl text-gray-400">₹24,999</p>
                <h3 className="text-6xl font-extrabold text-blue-600">₹9,999</h3>
                <p className="text-green-600 font-semibold">One-Time Payment</p>
              </div>
              <div className="space-y-4 mt-8">
                <Benefit text="54+ Live Interactive Sessions"/>
                <Benefit text="24+ Practical Contracts"/>
                <Benefit text="Expert Mentorship"/>
                <Benefit text="Lifetime Access"/>
                <Benefit text="Certificate of Completion"/>
              </div>
              <button className="mt-10 w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold hover:-translate-y-1 hover:shadow-2xl transition-all">
                Enroll Now <ArrowRight className="inline ml-2"/>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
