import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Brain, LineChart, Settings } from "lucide-react";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description = "" }: FeatureCardProps) => {
  return (
    <Card className="bg-white shadow-md hover:shadow-lg transition-shadow duration-300">
      <CardContent className="flex flex-col items-center text-center p-6">
        <div className="rounded-full bg-primary/10 p-4 mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

const FeaturesSection = () => {
  const features = [
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: "AI-Powered Workout Plans",
      description:
        "Personalized training programs that adapt to your progress, goals, and feedback in real-time.",
    },
    {
      icon: <LineChart className="h-8 w-8 text-primary" />,
      title: "Progress Tracking",
      description:
        "Visualize your fitness journey with detailed analytics and insights to keep you motivated.",
    },
    {
      icon: <Settings className="h-8 w-8 text-primary" />,
      title: "Personalization",
      description:
        "Customizable workouts that fit your schedule, equipment availability, and fitness preferences.",
    },
  ];

  return (
    <section id="features" className="py-20 px-4 md:px-8 lg:px-16 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powered by Intelligence
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover how our AI technology transforms your fitness experience
            with smart, adaptive features.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
