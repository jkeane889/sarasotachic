import React from "react";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { HelpCircle, Truck, Award, Clock } from "lucide-react";

const FAQSection = () => {
  const faqs = [
    {
      question: "What types of furniture do you specialize in?",
      answer:
        "We specialize in luxury handcrafted furniture including living room sets, bedroom collections, dining room furniture, home office pieces, and custom outdoor furniture. All pieces are made with premium materials and exceptional attention to detail.",
    },
    {
      question: "How long does it take to receive my custom furniture?",
      answer:
        "Custom furniture typically takes 6-12 weeks depending on the complexity and materials selected. We provide regular updates throughout the crafting process and will give you an accurate timeline during your consultation.",
    },
    {
      question: "Do you offer nationwide delivery?",
      answer:
        "Yes! We provide white-glove delivery service across all 50 states. Our professional delivery team will carefully transport and set up your furniture in your home, ensuring everything is perfect before they leave.",
    },
    {
      question: "What materials do you use in your furniture?",
      answer:
        "We use only the finest materials including solid hardwoods, premium leather, high-grade fabrics, and sustainable materials when requested. All hardware is commercial-grade and built to last for generations.",
    },
    {
      question: "Can you create custom pieces to match my existing decor?",
      answer:
        "Absolutely! Our design team specializes in creating custom pieces that perfectly complement your existing decor. We can match colors, styles, and dimensions to create a cohesive look throughout your home.",
    },
    {
      question: "What is your warranty policy?",
      answer:
        "We offer a comprehensive 10-year warranty on all structural components and a 5-year warranty on finishes and fabrics. We stand behind our craftsmanship and will address any issues that arise during the warranty period.",
    },
    {
      question: "Do you offer interior design consultation services?",
      answer:
        "Yes! Our certified interior designers can help you plan your entire space, from furniture selection to color coordination and room layout. This service is complimentary with furniture purchases over $10,000.",
    },
    {
      question: "What is your pricing structure?",
      answer:
        "Our pricing varies based on materials, size, and complexity. We provide transparent pricing during your consultation with no hidden fees. We also offer flexible payment plans for larger projects to make luxury furniture more accessible.",
    },
  ];

  const highlights = [
    {
      icon: <Award className="h-6 w-6 text-amber-600" />,
      title: "Premium Quality",
      description: "Handcrafted excellence",
    },
    {
      icon: <Truck className="h-6 w-6 text-green-600" />,
      title: "Nationwide Delivery",
      description: "All 50 states covered",
    },
    {
      icon: <Clock className="h-6 w-6 text-blue-600" />,
      title: "10-Year Warranty",
      description: "Built to last",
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
              <HelpCircle className="h-8 w-8 text-amber-600" />
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Everything you need to know about our luxury furniture collections,
            custom design services, and how we can transform your home.
          </motion.p>
        </div>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto"
        >
          {highlights.map((highlight, index) => (
            <Card
              key={index}
              className="text-center hover:shadow-md transition-shadow duration-300"
            >
              <CardContent className="p-6">
                <div className="mx-auto mb-3 p-2 bg-gray-50 rounded-full w-fit">
                  {highlight.icon}
                </div>
                <h3 className="font-semibold text-lg mb-1">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 text-sm">{highlight.description}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    value={`item-${index}`}
                    className="border-b border-gray-200 last:border-b-0"
                  >
                    <AccordionTrigger className="text-left hover:text-amber-600 transition-colors py-4">
                      <span className="font-semibold">{faq.question}</span>
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-8 text-white max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="mb-6 opacity-90">
              Schedule your complimentary consultation today and discover how
              our luxury furniture can transform your home into the space of
              your dreams.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-white text-amber-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                Schedule Consultation
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-amber-600 transition-colors">
                Contact Us
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
