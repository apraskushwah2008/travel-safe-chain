import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, MapPin, Smartphone, AlertTriangle, Users, Eye } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-hero py-20">
      <div className="absolute inset-0 bg-black/10"></div>
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <Badge className="mb-4 bg-white/20 text-white border-white/30">
              AI-Powered Safety System
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Smart Tourist
              <br />
              <span className="text-white/90">Safety Monitoring</span>
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-xl">
              Real-time tracking, digital ID generation, and AI-powered emergency response 
              system ensuring tourist safety across Northeast India.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-soft">
                <Smartphone className="mr-2 h-5 w-5" />
                Get Digital ID
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                <Eye className="mr-2 h-5 w-5" />
                View Dashboard
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 shadow-soft">
              <MapPin className="h-8 w-8 text-white mb-3" />
              <h3 className="font-semibold text-white mb-2">Geo-Fencing</h3>
              <p className="text-white/80 text-sm">Real-time location alerts and safety zones</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 shadow-soft mt-8">
              <Shield className="h-8 w-8 text-white mb-3" />
              <h3 className="font-semibold text-white mb-2">AI Detection</h3>
              <p className="text-white/80 text-sm">Anomaly detection and predictive alerts</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 shadow-soft">
              <AlertTriangle className="h-8 w-8 text-white mb-3" />
              <h3 className="font-semibold text-white mb-2">Panic Button</h3>
              <p className="text-white/80 text-sm">Instant emergency response system</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 border border-white/20 shadow-soft mt-8">
              <Users className="h-8 w-8 text-white mb-3" />
              <h3 className="font-semibold text-white mb-2">Authority Portal</h3>
              <p className="text-white/80 text-sm">Real-time monitoring and response dashboard</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;