import React, { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface TestimonialProps {
  name: string;
  avatar: string;
  rating: number;
  quote: string;
  role?: string;
  weightLoss?: string;
}

const TestimonialsSection = ({
  testimonials = defaultTestimonials,
}: {
  testimonials?: TestimonialProps[];
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleTestimonials, setVisibleTestimonials] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleTestimonials(1);
      } else if (window.innerWidth < 1024) {
        setVisibleTestimonials(2);
      } else {
        setVisibleTestimonials(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < visibleTestimonials; i++) {
      const index = (currentIndex + i) % testimonials.length;
      visible.push({ ...testimonials[index], displayIndex: i });
    }
    return visible;
  };

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Real Transformations, Real Results
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            See how our AI-powered fitness program has helped thousands achieve
            their weight loss goals.
          </p>
        </div>

        <div className="max-w-6xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="wait">
              {getVisibleTestimonials().map((testimonial, index) => (
                <motion.div
                  key={`${testimonial.name}-${currentIndex}-${index}`}
                  initial={{ opacity: 0, y: 50, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -50, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="h-full bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-center mb-4">
                        <Avatar className="h-16 w-16 mr-4">
                          <AvatarImage
                            src={testimonial.avatar}
                            alt={testimonial.name}
                          />
                          <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                            {testimonial.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold text-lg">
                            {testimonial.name}
                          </h4>
                          {testimonial.weightLoss && (
                            <p className="text-green-600 font-medium text-sm">
                              Lost {testimonial.weightLoss}
                            </p>
                          )}
                          {testimonial.role && (
                            <p className="text-sm text-gray-500">
                              {testimonial.role}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex mb-4">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <blockquote className="text-gray-700 italic flex-grow leading-relaxed">
                        "{testimonial.quote}"
                      </blockquote>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const defaultTestimonials: TestimonialProps[] = [
  {
    name: "Sarah Johnson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    rating: 5,
    quote:
      "I lost 35 pounds in just 12 weeks! The AI coach adapted my workouts perfectly as I got stronger. I've never felt more confident in my body.",
    role: "Marketing Executive",
    weightLoss: "35 lbs",
  },
  {
    name: "Michael Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    rating: 5,
    quote:
      "From 220 to 185 pounds in 4 months! The personalized meal plans and workout adjustments made all the difference. My energy levels are through the roof!",
    role: "Software Engineer",
    weightLoss: "35 lbs",
  },
  {
    name: "Aisha Patel",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aisha",
    rating: 5,
    quote:
      "Amazing results! Lost 28 pounds and gained so much muscle tone. The AI really understands my body and adjusts everything perfectly.",
    role: "Healthcare Professional",
    weightLoss: "28 lbs",
  },
  {
    name: "David Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
    rating: 5,
    quote:
      "42 pounds down and feeling incredible! This program changed my life. The AI coaching is like having a personal trainer who never gives up on you.",
    role: "Small Business Owner",
    weightLoss: "42 lbs",
  },
  {
    name: "Emma Wilson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
    rating: 5,
    quote:
      "I've tried everything, but this AI program finally worked! Lost 31 pounds and kept it off for 6 months now. The sustainable approach is key.",
    role: "Graphic Designer",
    weightLoss: "31 lbs",
  },
  {
    name: "James Thompson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
    rating: 5,
    quote:
      "From 250 to 195 pounds! The AI understood my busy schedule and created workouts I could actually stick to. Life-changing results!",
    role: "Construction Manager",
    weightLoss: "55 lbs",
  },
];

export default TestimonialsSection;
