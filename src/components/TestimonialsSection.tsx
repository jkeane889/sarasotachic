import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star } from "lucide-react";

interface TestimonialProps {
  name: string;
  avatar: string;
  rating: number;
  quote: string;
  role?: string;
}

const TestimonialsSection = ({
  testimonials = defaultTestimonials,
}: {
  testimonials?: TestimonialProps[];
}) => {
  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">What Our Users Say</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Real results from real people. See how Functional Fit AI has
            transformed fitness journeys.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <Carousel className="w-full">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={index}
                  className="md:basis-1/2 lg:basis-1/3 p-2"
                >
                  <Card className="h-full">
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-center mb-4">
                        <Avatar className="h-12 w-12 mr-4">
                          <AvatarImage
                            src={testimonial.avatar}
                            alt={testimonial.name}
                          />
                          <AvatarFallback>
                            {testimonial.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <h4 className="font-semibold">{testimonial.name}</h4>
                          {testimonial.role && (
                            <p className="text-sm text-slate-500">
                              {testimonial.role}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex mb-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
                          />
                        ))}
                      </div>
                      <blockquote className="text-slate-600 italic flex-grow">
                        "{testimonial.quote}"
                      </blockquote>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center mt-6">
              <CarouselPrevious className="relative static mr-2" />
              <CarouselNext className="relative static ml-2" />
            </div>
          </Carousel>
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
      "Functional Fit AI completely transformed my workout routine. The personalized plans adapt to my progress, and I've seen incredible results in just 8 weeks!",
    role: "Marketing Executive",
  },
  {
    name: "Michael Chen",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=michael",
    rating: 5,
    quote:
      "As someone with a busy schedule, I love how the app adjusts my workouts based on available time and equipment. The AI recommendations are spot-on!",
    role: "Software Engineer",
  },
  {
    name: "Aisha Patel",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=aisha",
    rating: 4,
    quote:
      "The progress tracking features keep me motivated, and the community support is amazing. I've never stuck with a fitness program this long before.",
    role: "Healthcare Professional",
  },
  {
    name: "David Rodriguez",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=david",
    rating: 5,
    quote:
      "After trying countless fitness apps, Functional Fit AI is the only one that actually understands my goals and helps me achieve them consistently.",
    role: "Small Business Owner",
  },
  {
    name: "Emma Wilson",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=emma",
    rating: 4,
    quote:
      "The personalization is incredible! It's like having a personal trainer who knows exactly what I need each day to keep improving.",
    role: "Graphic Designer",
  },
];

export default TestimonialsSection;
