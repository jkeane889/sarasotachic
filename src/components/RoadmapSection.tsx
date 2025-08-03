import React from "react";
import { motion } from "framer-motion";
import { CheckCircle, Target, TrendingUp, Award } from "lucide-react";

const RoadmapSection = () => {
  const roadmapSteps = [
    {
      week: "Week 1-2",
      title: "Foundation Building",
      description: "Establish healthy habits and baseline fitness",
      icon: <Target className="h-8 w-8" />,
      weightLoss: "3-5 lbs",
      color: "from-blue-400 to-blue-600",
    },
    {
      week: "Week 3-6",
      title: "Momentum Phase",
      description: "Accelerated fat burning and muscle building",
      icon: <TrendingUp className="h-8 w-8" />,
      weightLoss: "8-12 lbs",
      color: "from-green-400 to-green-600",
    },
    {
      week: "Week 7-10",
      title: "Transformation",
      description: "Visible body changes and strength gains",
      icon: <CheckCircle className="h-8 w-8" />,
      weightLoss: "12-18 lbs",
      color: "from-purple-400 to-purple-600",
    },
    {
      week: "Week 11-12",
      title: "Goal Achievement",
      description: "Reach your target weight and maintain results",
      icon: <Award className="h-8 w-8" />,
      weightLoss: "20+ lbs",
      color: "from-yellow-400 to-orange-500",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Your 12-Week Weight Loss Roadmap
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Follow our proven AI-guided path to sustainable weight loss. Each
            phase is designed to build upon the last for maximum results.
          </motion.p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-200 via-green-200 via-purple-200 to-orange-200 transform -translate-y-1/2 hidden lg:block"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {roadmapSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  <div className="bg-white rounded-2xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-200 transition-colors duration-300 relative z-10">
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-r ${step.color} flex items-center justify-center text-white mb-4 mx-auto`}
                    >
                      {step.icon}
                    </div>

                    <div className="text-center">
                      <h3 className="text-lg font-bold mb-2">{step.week}</h3>
                      <h4 className="text-xl font-semibold mb-3 text-gray-800">
                        {step.title}
                      </h4>
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        {step.description}
                      </p>

                      <div
                        className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${step.color} text-white font-semibold text-sm`}
                      >
                        Target: {step.weightLoss}
                      </div>
                    </div>
                  </div>

                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-4 border-blue-500 rounded-full flex items-center justify-center font-bold text-blue-600 text-sm z-20">
                    {index + 1}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center mt-16"
          >
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-3xl mx-auto">
              <h3 className="text-2xl font-bold mb-4">Why Our Roadmap Works</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600 mb-2">
                    94%
                  </div>
                  <p className="text-gray-600">Success Rate</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-2">
                    25 lbs
                  </div>
                  <p className="text-gray-600">Average Weight Loss</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-600 mb-2">
                    12 weeks
                  </div>
                  <p className="text-gray-600">To Transform</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
