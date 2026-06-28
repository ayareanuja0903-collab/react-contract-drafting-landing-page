import {
  FaUserGraduate,
  FaBookOpen,
  FaStar,
  FaBriefcase,
} from "react-icons/fa";

import statsData from "../../data/stats";

const icons = {
  FaUserGraduate,
  FaBookOpen,
  FaBriefcase,
  FaStar,
};

const Stats = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {statsData.map((stat) => {
            const Icon = icons[stat.icon];

            return (
              <div
                key={stat.id}
                className="bg-white rounded-xl shadow-md p-6 text-center"
              >
                <div
                  className={`w-16 h-16 mx-auto flex items-center justify-center rounded-full ${stat.bg}`}
                >
                  <Icon className={`text-3xl ${stat.color}`} />
                </div>

                <h3 className="text-3xl font-bold mt-4">
                  {stat.number}
                </h3>

                <p className="text-gray-600 mt-2">
                  {stat.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;