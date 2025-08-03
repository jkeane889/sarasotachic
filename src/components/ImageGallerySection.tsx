import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface FurnitureProject {
  id: string;
  clientName: string;
  location: string;
  image: string;
  projectType: string;
  completionTime: string;
  testimonial: string;
  rating: number;
  featured?: boolean;
}

const ImageGallerySection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const projects: FurnitureProject[] = [
    {
      id: "1",
      clientName: "The Hendersons",
      location: "Beverly Hills, CA",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
      projectType: "Complete Living Room",
      completionTime: "6 weeks",
      testimonial:
        "Absolutely stunning craftsmanship. Every piece is a work of art that transformed our home.",
      rating: 5,
      featured: true,
    },
    {
      id: "2",
      clientName: "The Johnsons",
      location: "Manhattan, NY",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
      projectType: "Master Bedroom Suite",
      completionTime: "4 weeks",
      testimonial:
        "The attention to detail is incredible. Our bedroom feels like a luxury hotel suite.",
      rating: 5,
    },
    {
      id: "3",
      clientName: "The Williamses",
      location: "Miami, FL",
      image:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80",
      projectType: "Dining Room Collection",
      completionTime: "5 weeks",
      testimonial:
        "Exceptional quality and service. Our dinner parties have never been more elegant.",
      rating: 5,
    },
    {
      id: "4",
      clientName: "The Davises",
      location: "Austin, TX",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
      projectType: "Home Office Design",
      completionTime: "3 weeks",
      testimonial:
        "Professional, beautiful, and functional. Working from home has never been so inspiring.",
      rating: 5,
    },
    {
      id: "5",
      clientName: "The Millers",
      location: "Seattle, WA",
      image:
        "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80",
      projectType: "Custom Kitchen Island",
      completionTime: "4 weeks",
      testimonial:
        "The centerpiece of our kitchen. Beautiful craftsmanship that's both stunning and practical.",
      rating: 5,
    },
    {
      id: "6",
      clientName: "The Garcias",
      location: "Phoenix, AZ",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80",
      projectType: "Outdoor Furniture Set",
      completionTime: "5 weeks",
      testimonial:
        "Weather-resistant luxury that looks amazing. Our patio is now our favorite room.",
      rating: 5,
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % Math.ceil(projects.length / 3));
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + Math.ceil(projects.length / 3)) %
        Math.ceil(projects.length / 3),
    );
  };

  const getVisibleProjects = () => {
    const startIndex = currentIndex * 3;
    return projects.slice(startIndex, startIndex + 3);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Featured Client Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Discover how we've transformed luxury homes across America with our
            handcrafted furniture collections and bespoke design services.
          </motion.p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="wait">
              {getVisibleProjects().map((project, index) => (
                <motion.div
                  key={`${project.id}-${currentIndex}`}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -50 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 bg-white">
                    <div className="relative">
                      <div className="aspect-[4/3] relative overflow-hidden">
                        <img
                          src={project.image}
                          alt={`${project.clientName} furniture project`}
                          className="w-full h-full object-cover transition-all duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                        {project.featured && (
                          <Badge className="absolute top-4 right-4 bg-amber-600 text-white">
                            Featured
                          </Badge>
                        )}
                        <div className="absolute bottom-4 left-4 text-white">
                          <div className="flex items-center gap-1 text-sm">
                            <MapPin className="h-3 w-3" />
                            <span>{project.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-xl font-semibold">
                          {project.clientName}
                        </h3>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: project.rating }).map(
                            (_, i) => (
                              <Star
                                key={i}
                                className="h-4 w-4 fill-yellow-400 text-yellow-400"
                              />
                            ),
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                        <span className="font-medium">
                          {project.projectType}
                        </span>
                        <span>•</span>
                        <span>{project.completionTime}</span>
                      </div>
                      <p className="text-gray-700 text-sm italic leading-relaxed">
                        &quot;{project.testimonial}&quot;
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="rounded-full"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>

            <div className="flex gap-2">
              {Array.from({
                length: Math.ceil(projects.length / 3),
              }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    index === currentIndex ? "bg-amber-600" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="rounded-full"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-white rounded-2xl p-8 shadow-lg max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Transform Your Home?
            </h3>
            <p className="text-gray-600 mb-6">
              Join our satisfied clients across the United States. Schedule your
              consultation today and discover how our luxury furniture can
              elevate your living spaces.
            </p>
            <Button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3">
              Schedule Your Consultation
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ImageGallerySection;
