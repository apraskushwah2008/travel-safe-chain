import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  CreditCard, 
  QrCode, 
  Shield, 
  Calendar,
  MapPin,
  Phone,
  Download,
  Copy,
  CheckCircle
} from "lucide-react";

const DigitalIdGenerator = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    passport: "",
    phone: "",
    emergency: "",
    duration: "",
    destination: ""
  });

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <section id="digital-id" className="py-20 bg-muted/30">
      <div className="container max-w-4xl">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-accent/10 text-accent border-accent/20">
            Digital ID Generation
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Secure Tourist Identity</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Generate your blockchain-secured digital tourist ID for enhanced safety and seamless travel experience
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            <div className="flex items-center gap-4">
              <div className={`flex items-center gap-2 ${step >= 1 ? 'text-primary' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 1 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  {step > 1 ? <CheckCircle className="h-4 w-4" /> : '1'}
                </div>
                <span className="hidden sm:block">Basic Info</span>
              </div>
              <div className="w-8 h-px bg-border"></div>
              <div className={`flex items-center gap-2 ${step >= 2 ? 'text-primary' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 2 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  {step > 2 ? <CheckCircle className="h-4 w-4" /> : '2'}
                </div>
                <span className="hidden sm:block">Travel Details</span>
              </div>
              <div className="w-8 h-px bg-border"></div>
              <div className={`flex items-center gap-2 ${step >= 3 ? 'text-primary' : 'text-muted-foreground'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= 3 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  {step === 3 ? <CheckCircle className="h-4 w-4" /> : '3'}
                </div>
                <span className="hidden sm:block">Generate ID</span>
              </div>
            </div>
          </div>

          <Card className="bg-gradient-card border-0 shadow-medium">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                {step === 1 && "Basic Information"}
                {step === 2 && "Travel Details"}
                {step === 3 && "Your Digital Tourist ID"}
              </CardTitle>
              <CardDescription>
                {step === 1 && "Enter your personal and contact information"}
                {step === 2 && "Provide travel itinerary and emergency contacts"}
                {step === 3 && "Download and save your secure digital ID"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {step === 1 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input 
                        id="name" 
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="passport">Passport/Aadhaar</Label>
                      <Input 
                        id="passport" 
                        placeholder="A12345678"
                        value={formData.passport}
                        onChange={(e) => setFormData({...formData, passport: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone" 
                      placeholder="+91 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                  </div>
                  <div>
                    <Label htmlFor="emergency">Emergency Contact</Label>
                    <Input 
                      id="emergency" 
                      placeholder="Emergency contact number"
                      value={formData.emergency}
                      onChange={(e) => setFormData({...formData, emergency: e.target.value})}
                    />
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="destination">Primary Destination</Label>
                      <Input 
                        id="destination" 
                        placeholder="Shillong, Meghalaya"
                        value={formData.destination}
                        onChange={(e) => setFormData({...formData, destination: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="duration">Visit Duration</Label>
                      <Input 
                        id="duration" 
                        placeholder="7 days"
                        value={formData.duration}
                        onChange={(e) => setFormData({...formData, duration: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="p-4 bg-info/5 rounded-lg border border-info/20">
                    <div className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-info mt-0.5" />
                      <div>
                        <h4 className="font-medium text-info mb-1">Blockchain Security</h4>
                        <p className="text-sm text-muted-foreground">
                          Your digital ID will be secured using blockchain technology, ensuring tamper-proof identity verification.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="mx-auto w-32 h-32 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 shadow-glow">
                      <QrCode className="h-16 w-16 text-white" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">Digital Tourist ID Generated</h3>
                    <Badge className="bg-success/10 text-success border-success/20 mb-4">
                      ID: TID-2024-{Math.floor(Math.random() * 10000)}
                    </Badge>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Destination</span>
                      </div>
                      <span className="text-sm font-medium">{formData.destination || "Shillong, Meghalaya"}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Valid Until</span>
                      </div>
                      <span className="text-sm font-medium">
                        {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">Emergency Contact</span>
                      </div>
                      <span className="text-sm font-medium">{formData.emergency || "+91 9876543210"}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button className="flex-1 bg-gradient-primary text-primary-foreground">
                      <Download className="mr-2 h-4 w-4" />
                      Download ID Card
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Copy className="mr-2 h-4 w-4" />
                      Copy ID Number
                    </Button>
                  </div>
                </div>
              )}

              {step < 3 && (
                <div className="flex justify-between mt-6">
                  <Button 
                    variant="outline" 
                    onClick={handlePrevStep}
                    disabled={step === 1}
                  >
                    Previous
                  </Button>
                  <Button onClick={handleNextStep} className="bg-gradient-primary text-primary-foreground">
                    {step === 2 ? "Generate ID" : "Next"}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default DigitalIdGenerator;