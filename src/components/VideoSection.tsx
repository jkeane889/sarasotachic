import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, Clock, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ExerciseVideo {
  id: string;
  title: string;
  duration: string;
  difficulty: string;
  thumbnail: string;
  category: string;
  participants: number;
}

const VideoSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "HIIT", "Strength", "Cardio", "Yoga", "Core"];

  const exerciseVideos: ExerciseVideo[] = [
    {
      id: "1",
      title: "Full Body HIIT Blast",
      duration: "25 min",
      difficulty: "Intermediate",
      thumbnail:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
      category: "HIIT",
      participants: 15420,
    },
    {
      id: "2",
      title: "Upper Body Strength Builder",
      duration: "30 min",
      difficulty: "Advanced",
      thumbnail:
        "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80",
      category: "Strength",
      participants: 12350,
    },
    {
      id: "3",
      title: "Cardio Fat Burner",
      duration: "20 min",
      difficulty: "Beginner",
      thumbnail:
        "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=600&q=80",
      category: "Cardio",
      participants: 18750,
    },
    {
      id: "4",
      title: "Core Crusher Workout",
      duration: "15 min",
      difficulty: "Intermediate",
      thumbnail:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80",
      category: "Core",
      participants: 9840,
    },
    {
      id: "5",
      title: "Flexibility & Flow Yoga",
      duration: "35 min",
      difficulty: "Beginner",
      thumbnail:
        "https://images.unsplash.com/photo-1506629905607-d9c297d3d2a5?w=600&q=80",
      category: "Yoga",
      participants: 14200,
    },
    {
      id: "6",
      title: "Lower Body Power",
      duration: "28 min",
      difficulty: "Advanced",
      thumbnail:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
      category: "Strength",
      participants: 11680,
    },
  ];

  const filteredVideos =
    selectedCategory === "All"
      ? exerciseVideos
      : exerciseVideos.filter((video) => video.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "Advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Exercise Video Library
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Access hundreds of expert-led workout videos. From beginner-friendly
            routines to advanced challenges, find the perfect workout for your
            fitness level.
          </motion.p>
        </div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? "bg-blue-600 text-white shadow-lg"
                  : "bg-white text-gray-600 hover:bg-blue-50 hover:text-blue-600"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <button className="bg-white/90 hover:bg-white transition-colors rounded-full p-4">
                      <Play
                        className="h-8 w-8 text-blue-600 ml-1"
                        fill="currentColor"
                      />
                    </button>
                  </div>
                  <Badge
                    className={`absolute top-3 right-3 ${getDifficultyColor(video.difficulty)}`}
                  >
                    {video.difficulty}
                  </Badge>
                </div>

                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-blue-600 transition-colors">
                    {video.title}
                  </h3>

                  <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{video.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      <span>{video.participants.toLocaleString()} joined</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="text-xs">
                      {video.category}
                    </Badge>
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors">
                      Watch Now →
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Start Your Fitness Journey?
            </h3>
            <p className="mb-6 opacity-90">
              Get unlimited access to our complete video library plus
              personalized AI coaching.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              Start Free Trial
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
