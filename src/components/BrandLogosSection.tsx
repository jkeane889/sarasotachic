import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Star, Users } from "lucide-react";

const BrandLogosSection = () => {
  const partnerBrands = [
    {
      name: "West Elm",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center",
      category: "Retail Partner",
      description: "Premium furniture retail collaboration",
    },
    {
      name: "Restoration Hardware",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center",
      category: "Design Partner",
      description: "Luxury home furnishing alliance",
    },
    {
      name: "Pottery Barn",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center",
      category: "Retail Partner",
      description: "Home decor collaboration",
    },
    {
      name: "CB2",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center",
      category: "Design Partner",
      description: "Modern furniture partnership",
    },
    {
      name: "Room & Board",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center",
      category: "Manufacturing",
      description: "Quality craftsmanship alliance",
    },
    {
      name: "Design Within Reach",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center",
      category: "Design Partner",
      description: "Contemporary design collaboration",
    },
    {
      name: "Herman Miller",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center",
      category: "Design Partner",
      description: "Iconic furniture design partnership",
    },
    {
      name: "Knoll",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=100&fit=crop&crop=center",
      category: "Manufacturing",
      description: "Modern office furniture collaboration",
    },
  ];

  const stats = [
    {
      icon: <Award className="h-6 w-6 text-amber-600" />,
      number: "50+",
      label: "Brand Partners",
      description: "Trusted collaborations",
    },
    {
      icon: <Star className="h-6 w-6 text-blue-600" />,
      number: "15+",
      label: "Years Experience",
      description: "Industry expertise",
    },
    {
      icon: <Users className="h-6 w-6 text-green-600" />,
      number: "10K+",
      label: "Happy Clients",
      description: "Satisfied customers",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex justify-center mb-6"
          >
            <div className="p-3 bg-amber-100 rounded-full">
              <Award className="h-8 w-8 text-amber-600" />
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Trusted by Leading Brands
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            We collaborate with the most prestigious furniture and design brands
            to bring you exceptional quality and unmatched craftsmanship.
          </motion.p>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto"
        >
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-md transition-shadow duration-300"
            >
              <CardContent className="p-6">
                <div className="mx-auto mb-3 p-2 bg-gray-50 rounded-full w-fit">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.number}
                </div>
                <h3 className="font-semibold text-lg mb-1">{stat.label}</h3>
                <p className="text-gray-600 text-sm">{stat.description}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Brand Logos Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
        >
          {partnerBrands.map((brand, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary" className="text-xs">
                      {brand.category}
                    </Badge>
                  </div>

                  <div className="aspect-[2/1] bg-gray-100 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                    <div className="text-2xl font-bold text-gray-400 text-center">
                      {brand.name}
                    </div>
                  </div>

                  <h3 className="font-semibold text-lg mb-2 group-hover:text-amber-600 transition-colors">
                    {brand.name}
                  </h3>
                  <p className="text-gray-600 text-sm">{brand.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-8 text-white max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Partner with Excellence</h3>
            <p className="mb-6 opacity-90">
              Join our network of premium brands and discover how our
              partnerships create exceptional value for discerning clients.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-amber-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Become a Partner
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-amber-600 transition-colors">
                View All Partners
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandLogosSection;
