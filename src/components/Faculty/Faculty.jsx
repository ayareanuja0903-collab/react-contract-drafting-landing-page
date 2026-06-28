import {
  FaLinkedin,
  FaEnvelope,
  FaGraduationCap,
} from "react-icons/fa";

import facultyMembers from "../../data/faculty";

const Faculty = () => {
  return (
    <section className="py-20" id="faculty">
      <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-20">
        <span className="inline-flex rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2 text-sm font-semibold text-white">
          ⭐ Expert Faculty
        </span>

        <h2 className="mt-6 text-5xl font-extrabold">
          Meet the
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {" "}Experts Driving Your Success
          </span>
        </h2>

        <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600">
          Learn practical contract drafting from accomplished lawyers,
          corporate professionals, and industry mentors with years of real-world experience.
        </p>
      </div>

        <div className="grid md:grid-cols-3 gap-8">
          {facultyMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-xl shadow-lg p-6 text-center group relative overflow-hidden rounded-3xl bg-white p-8 border border-slate-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
              />

              <h3 className="text-xl font-bold">{member.name}</h3>

              <p>{member.designation}</p>

              <p className="flex justify-center items-center gap-2 mt-2">
                <FaGraduationCap />
                {member.experience}
              </p>

              <div className="flex justify-center gap-4 mt-4">
                <a href={member.linkedin}>
                  <FaLinkedin />
                </a>

                <a href={member.email}>
                  <FaEnvelope />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faculty;