import React from "react";
import HeroSection from "./HeroSection";
import ImageGallerySection from "./ImageGallerySection";
import FAQSection from "./FAQSection";
import BrandLogosSection from "./BrandLogosSection";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Menu,
  Home as HomeIcon,
  Sofa,
  Phone,
} from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <a
              href="#"
              className="text-2xl font-bold text-primary flex items-center gap-2"
            >
              <Sofa className="h-6 w-6" />
              Luxe Furniture Co.
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#collections"
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              Collections
            </a>
            <a
              href="#gallery"
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              Our Work
            </a>
            <a
              href="#faq"
              className="text-foreground/80 hover:text-primary transition-colors"
            >
              FAQ
            </a>
            <Button variant="default" size="sm">
              Schedule Consultation
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <nav className="flex flex-col space-y-6 pt-10">
                  <a
                    href="#collections"
                    className="text-foreground/80 hover:text-primary transition-colors text-lg"
                  >
                    Collections
                  </a>
                  <a
                    href="#gallery"
                    className="text-foreground/80 hover:text-primary transition-colors text-lg"
                  >
                    Our Work
                  </a>
                  <a
                    href="#faq"
                    className="text-foreground/80 hover:text-primary transition-colors text-lg"
                  >
                    FAQ
                  </a>
                  <Button variant="default" size="sm" className="w-full">
                    Schedule Consultation
                  </Button>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="pt-16">
        {/* Hero Section */}
        <HeroSection />

        {/* Brand Logos Section */}
        <BrandLogosSection />

        {/* Collections Section */}
        <section id="collections" className="py-20 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Our Luxury Collections
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
              Discover our curated collections of handcrafted furniture,
              designed to elevate every room in your home with timeless
              elegance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              <div className="group cursor-pointer">
                <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80"
                    alt="Living Room Collection"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">Living Room</h3>
                <p className="text-gray-600">
                  Sophisticated seating and entertainment solutions
                </p>
              </div>
              <div className="group cursor-pointer">
                <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"
                    alt="Bedroom Collection"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">Bedroom</h3>
                <p className="text-gray-600">
                  Luxurious beds and bedroom furniture
                </p>
              </div>
              <div className="group cursor-pointer">
                <div className="aspect-[4/3] rounded-lg overflow-hidden mb-4">
                  <img
                    src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80"
                    alt="Dining Room Collection"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h3 className="text-xl font-semibold mb-2">Dining Room</h3>
                <p className="text-gray-600">
                  Elegant dining sets for memorable gatherings
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Image Gallery Section */}
        <section id="gallery">
          <ImageGallerySection />
        </section>

        {/* FAQ Section */}
        <section id="faq">
          <FAQSection />
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Home?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Schedule your complimentary consultation today and discover how
              our luxury furniture can create the home of your dreams.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button
                size="lg"
                variant="default"
                className="bg-amber-600 hover:bg-amber-700"
              >
                <Phone className="h-4 w-4 mr-2" />
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline">
                View Our Portfolio
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <a
                href="#"
                className="text-xl font-bold text-primary flex items-center gap-2 mb-4"
              >
                <Sofa className="h-5 w-5" />
                Luxe Furniture Co.
              </a>
              <p className="text-muted-foreground mb-4">
                Handcrafted luxury furniture for exceptional homes across
                America.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Twitter size={20} />
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Linkedin size={20} />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Navigation</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="/"
                    className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2"
                  >
                    <HomeIcon size={16} />
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#collections"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Collections
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Our Work
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Custom Furniture
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Interior Design
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    White Glove Delivery
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Consultation
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Warranty
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-12 pt-8 text-center text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} Luxe Furniture Co. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
