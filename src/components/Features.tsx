import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Brain, 
  Smartphone, 
  Globe, 
  Lock,
  Zap,
  Users,
  Bell,
  Shield
} from "lucide-react";

const Features = () => {
  return (
    <section id="features" className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            System Features
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Advanced Safety Technology</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Cutting-edge AI, blockchain, and IoT technologies working together to ensure tourist safety
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">AI Anomaly Detection</CardTitle>
              <CardDescription>
                Machine learning algorithms detect unusual patterns and potential safety risks
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Behavioral pattern analysis</li>
                <li>• Route deviation alerts</li>
                <li>• Silence detection</li>
                <li>• Predictive risk assessment</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <Smartphone className="h-6 w-6 text-secondary" />
              </div>
              <CardTitle className="text-lg">Mobile Safety App</CardTitle>
              <CardDescription>
                Comprehensive mobile application with real-time safety features
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Geo-fencing alerts</li>
                <li>• One-tap panic button</li>
                <li>• Live location sharing</li>
                <li>• Offline emergency mode</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Lock className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="text-lg">Blockchain Security</CardTitle>
              <CardDescription>
                Tamper-proof digital identity and secure data management
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Immutable ID records</li>
                <li>• Encrypted data storage</li>
                <li>• Privacy protection</li>
                <li>• Audit trail logging</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-info/10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-info" />
              </div>
              <CardTitle className="text-lg">Multilingual Support</CardTitle>
              <CardDescription>
                Accessible in 10+ Indian languages plus English
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Voice emergency calls</li>
                <li>• Text-to-speech alerts</li>
                <li>• Regional language UI</li>
                <li>• Cultural accessibility</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-success" />
              </div>
              <CardTitle className="text-lg">Real-Time Response</CardTitle>
              <CardDescription>
                Instant alert dispatch and coordinated emergency response
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Automated E-FIR generation</li>
                <li>• Nearest unit dispatch</li>
                <li>• Family notifications</li>
                <li>• Emergency services integration</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-warning" />
              </div>
              <CardTitle className="text-lg">Authority Dashboard</CardTitle>
              <CardDescription>
                Comprehensive monitoring and management portal
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Tourist heat maps</li>
                <li>• Live incident tracking</li>
                <li>• Resource allocation</li>
                <li>• Analytics & reporting</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center mb-4">
                <Bell className="h-6 w-6 text-destructive" />
              </div>
              <CardTitle className="text-lg">IoT Integration</CardTitle>
              <CardDescription>
                Smart wearables for enhanced safety in remote areas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Continuous health monitoring</li>
                <li>• GPS tracking bands</li>
                <li>• Manual SOS triggers</li>
                <li>• Environmental sensors</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-0 shadow-soft hover:shadow-medium transition-shadow">
            <CardHeader>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-lg">Data Privacy</CardTitle>
              <CardDescription>
                End-to-end encryption and privacy compliance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• GDPR compliance</li>
                <li>• Selective data sharing</li>
                <li>• Consent management</li>
                <li>• Secure data deletion</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Features;