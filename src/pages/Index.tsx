import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TouristDashboard from "@/components/TouristDashboard";
import AuthorityDashboard from "@/components/AuthorityDashboard";
import DigitalIdGenerator from "@/components/DigitalIdGenerator";
import Features from "@/components/Features";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Shield,
  Heart,
  ArrowRight
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <TouristDashboard />
        <AuthorityDashboard />
        <DigitalIdGenerator />
        <Features />
        
        {/* Statistics Section */}
        <section className="py-20 bg-primary/5">
          <div className="container">
            <div className="text-center mb-12">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                System Impact
              </Badge>
              <h2 className="text-3xl lg:text-4xl font-bold mb-4">Protecting Northeast Tourism</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Real results from our comprehensive safety monitoring system
              </p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">2.8M+</div>
                <div className="text-muted-foreground">Tourists Monitored</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-success mb-2">99.7%</div>
                <div className="text-muted-foreground">Safety Score</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-info mb-2">45s</div>
                <div className="text-muted-foreground">Avg Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-warning mb-2">24/7</div>
                <div className="text-muted-foreground">Active Monitoring</div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-gradient-hero">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <Shield className="h-16 w-16 text-white mx-auto mb-6" />
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Start Your Safe Journey Today
              </h2>
              <p className="text-xl text-white/90 mb-8">
                Join thousands of tourists who trust our AI-powered safety system for their Northeast India adventures.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-soft">
                  <Heart className="mr-2 h-5 w-5" />
                  Generate Your Digital ID
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                  Download Mobile App
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t">
        <div className="container py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="h-6 w-6 text-primary" />
                <div>
                  <h3 className="font-bold text-primary">SafeTour</h3>
                  <p className="text-xs text-muted-foreground">Smart Safety System</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                AI-powered tourist safety monitoring system for Northeast India, ensuring secure and memorable travel experiences.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <a href="#dashboard" className="block text-muted-foreground hover:text-primary transition-colors">
                  Tourist Dashboard
                </a>
                <a href="#authority" className="block text-muted-foreground hover:text-primary transition-colors">
                  Authority Portal
                </a>
                <a href="#digital-id" className="block text-muted-foreground hover:text-primary transition-colors">
                  Digital ID Generator
                </a>
                <a href="#features" className="block text-muted-foreground hover:text-primary transition-colors">
                  Features
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Emergency Contacts</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>Police: 100</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  <span>Tourist Helpline: 1363</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  <span>emergency@safetour.gov.in</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Regional Offices</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <span>Shillong: Police Bazar, Meghalaya</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <span>Guwahati: Paltan Bazaar, Assam</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-0.5" />
                  <span>Itanagar: Naharlagun, Arunachal Pradesh</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 SafeTour - Smart Tourist Safety Monitoring System. All rights reserved.</p>
            <p className="mt-2">Developed for Northeast India Tourism Department</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;