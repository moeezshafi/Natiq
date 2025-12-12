import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { Stethoscope, Building2, ShoppingBag, Hotel, GraduationCap, Plane, Home as HomeIcon, Utensils } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function UseCases() {
  const industries = [
    {
      title: "Healthcare",
      icon: <Stethoscope className="w-8 h-8 text-primary" />,
      description: "Transform patient care with AI-powered voice agents.",
      features: ["24/7 symptom assessment", "Appointment scheduling", "Medication reminders", "Post-care instructions"]
    },
    {
      title: "Financial Services",
      icon: <Building2 className="w-8 h-8 text-blue-400" />,
      description: "Secure, efficient, and personalized financial support.",
      features: ["Account balance inquiries", "Fraud detection alerts", "Fund transfers", "Investment support"]
    },
    {
      title: "Retail",
      icon: <ShoppingBag className="w-8 h-8 text-pink-400" />,
      description: "Enhance shopping experiences across channels.",
      features: ["Order status tracking", "Product recommendations", "Return processing", "Stock availability"]
    },
    {
      title: "Hospitality",
      icon: <Hotel className="w-8 h-8 text-orange-400" />,
      description: "Enhance guest experiences and streamline operations.",
      features: ["Room service orders", "Booking assistance", "Local recommendations", "Housekeeping requests"]
    },
    {
      title: "Education",
      icon: <GraduationCap className="w-8 h-8 text-yellow-400" />,
      description: "Support students and streamline administration.",
      features: ["Course registration", "Grade inquiries", "Campus navigation", "Financial aid guidance"]
    },
    {
      title: "Travel",
      icon: <Plane className="w-8 h-8 text-sky-400" />,
      description: "Streamline bookings and provide 24/7 assistance.",
      features: ["Flight reservations", "Itinerary management", "Emergency assistance", "Language translation"]
    },
    {
      title: "Real Estate",
      icon: <HomeIcon className="w-8 h-8 text-green-400" />,
      description: "Revolutionize property management and sales.",
      features: ["Viewing scheduling", "Maintenance requests", "Property information", "Tenant communication"]
    },
    {
      title: "Restaurants",
      icon: <Utensils className="w-8 h-8 text-red-400" />,
      description: "Streamline ordering and kitchen operations.",
      features: ["24/7 phone orders", "Table reservations", "Menu information", "Delivery dispatch"]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <div className="pt-32 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl font-display font-bold mb-6">Industry Solutions</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore how Natiq's AI voice agents are revolutionizing different industries with tailored Arabic solutions.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-zinc-900/50 border-white/10 hover:border-primary/50 transition-colors h-full">
                  <CardHeader>
                    <div className="mb-4 p-3 bg-white/5 w-fit rounded-xl">
                      {industry.icon}
                    </div>
                    <CardTitle className="text-xl font-bold text-white">{industry.title}</CardTitle>
                    <CardDescription className="text-base pt-2">{industry.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {industry.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
