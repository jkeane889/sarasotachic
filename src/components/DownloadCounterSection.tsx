import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Download, Users, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const DownloadCounterSection = () => {
  const [downloadCount, setDownloadCount] = useState(0);
  const targetCount = 47832;

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const increment = targetCount / (duration / 50);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= targetCount) {
        setDownloadCount(targetCount);
        clearInterval(timer);
      } else {
        setDownloadCount(Math.floor(current));
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const stats = [
    {
      icon: <Download className="h-8 w-8 text-blue-600" />,
      value: downloadCount.toLocaleString(),
      label: "Ebook Downloads",
      description: "People have downloaded our free guide",
    },
    {
      icon: <Users className="h-8 w-8 text-green-600" />,
      value: "12,847",
      label: "Success Stories",
      description: "Achieved their fitness goals",
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-purple-600" />,
      value: "94%",
      label: "Success Rate",
      description: "Of users see results in 30 days",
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
            Join Thousands Who've Already Started
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Our free fitness transformation guide has helped thousands of people
            achieve their dream body. See the numbers for yourself.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Card className="text-center hover:shadow-lg transition-shadow duration-300 bg-gradient-to-br from-gray-50 to-white">
                <CardContent className="p-8">
                  <div className="mx-auto mb-4 p-3 bg-gray-100 rounded-full w-fit">
                    {stat.icon}
                  </div>
                  <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {stat.label}
                  </h3>
                  <p className="text-gray-600 text-sm">{stat.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Don't Wait - Start Your Transformation Today!
            </h3>
            <p className="mb-6 opacity-90">
              Join the thousands who have already downloaded our guide and are
              seeing amazing results.
            </p>
            <div className="flex items-center justify-center gap-2 text-lg font-semibold">
              <Download className="h-5 w-5" />
              <span>Download count updates every minute</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default DownloadCounterSection;
