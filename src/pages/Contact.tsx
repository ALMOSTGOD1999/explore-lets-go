import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useParallax } from "@/hooks/use-parallax";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useSEO } from "@/hooks/use-seo";

const Contact = () => {
  useSEO({
    title: "Contact Let's Go | Tour Operator in Berhampore",
    description:
      "Get in touch with Let's Go, your trusted tour operator in Berhampore. Contact our travel agency in Murshidabad for tour packages, bookings and travel enquiries.",
    path: "/contact",
  });

  const { toast } = useToast();
  const parallaxOffset = useParallax(0.3);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you as soon as possible.",
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="py-20 pt-32 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{ 
            transform: `translateY(${parallaxOffset}px)`,
            backgroundImage: 'radial-gradient(circle at 60% 40%, hsl(var(--primary)) 0%, transparent 50%), radial-gradient(circle at 20% 70%, hsl(var(--secondary)) 0%, transparent 50%)',
          }}
        />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12 animate-fade-up">
            <h1 
              className="text-4xl md:text-5xl font-bold mb-4"
              style={{ transform: `translateY(${-parallaxOffset * 0.2}px)` }}
            >
              Get In Touch
            </h1>
            <p 
              className="text-xl text-muted-foreground max-w-2xl mx-auto"
              style={{ transform: `translateY(${-parallaxOffset * 0.15}px)` }}
            >
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div className="space-y-8 animate-fade-up">
              <div>
                <h2 className="text-xl md:text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-4 md:space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground">hello@letsgo.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Office</h3>
                      <p className="text-muted-foreground">
                        123 Travel Street<br />
                        Adventure City, AC 12345
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6 animate-scale-in">
              <div>
                <Input placeholder="Your Name" required />
              </div>
              <div>
                <Input type="email" placeholder="Your Email" required />
              </div>
              <div>
                <Input placeholder="Subject" required />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message"
                  className="min-h-32"
                  required
                />
              </div>
              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;
