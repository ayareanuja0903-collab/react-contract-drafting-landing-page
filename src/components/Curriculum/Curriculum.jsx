import Accordion from "./Accordion";
import curriculum from "../../data/curriculum";

const Curriculum = () => {
  return (
    <section id="curriculum" className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700y-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10">
          Course Curriculum
        </h2>

        {/* <div className="space-y-4">
          {curriculum.map((module) => (
            <Accordion key={module.id} module={module} />
          ))}
        </div> */}

        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold">
            🚀 Course Roadmap
          </div>

          <h2 className="mt-6 text-5xl font-bold">
            From Beginner to
           <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent"> Contract Drafting Expert</span>
          </h2>

          <p className="mt-5 text-gray-600 text-lg max-w-3xl mx-auto">
            Explore each module with practical exercises, expert guidance, and
            industry-focused projects that prepare you for professional legal work.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Curriculum;