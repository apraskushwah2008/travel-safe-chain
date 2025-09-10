import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Shield, 
  MapPin, 
  AlertTriangle, 
  Phone, 
  Clock,
  Navigation,
  Heart,
  Battery
} from "lucide-react";

const TouristDashboard = () => {
  return (
    <section id="dashboard" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Tourist Dashboard
          </Badge>
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Your Safety Overview</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real-time safety monitoring with AI-powered alerts and emergency response capabilities
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Safety Score */}
          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Shield className="h-5 w-5 text-success" />
                Safety Score
              </CardTitle>
              <CardDescription>Current risk assessment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-success">85</span>
                  <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                    Good
                  </Badge>
                </div>
                <Progress value={85} className="h-2" />
                <p className="text-sm text-muted-foreground">
                  Based on location, weather, and activity patterns
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Current Location */}
          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <MapPin className="h-5 w-5 text-info" />
                Current Location
              </CardTitle>
              <CardDescription>Safe zone status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
                  <span className="font-medium">Shillong, Meghalaya</span>
                </div>
                <p className="text-sm text-muted-foreground">Ward Nehru Park, Safe Tourist Zone</p>
                <Badge variant="outline" className="text-success border-success/30 bg-success/5">
                  Safe Zone
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Phone className="h-5 w-5 text-destructive" />
                Emergency
              </CardTitle>
              <CardDescription>Quick access to help</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Button className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-medium">
                  <AlertTriangle className="mr-2 h-4 w-4" />
                  Panic Button
                </Button>
                <div className="text-center text-sm text-muted-foreground">
                  Police: 100 | Tourist Helpline: 1363
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="bg-gradient-card border-0 shadow-soft lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Recent Activity
              </CardTitle>
              <CardDescription>Your travel timeline and safety events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 bg-success/5 rounded-lg border border-success/20">
                  <div className="w-2 h-2 rounded-full bg-success"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Entered Safe Tourist Zone</p>
                    <p className="text-xs text-muted-foreground">Shillong Police Station - 2:30 PM</p>
                  </div>
                  <Badge variant="outline" className="text-success border-success/30 bg-success/5 text-xs">
                    Safe
                  </Badge>
                </div>
                <div className="flex items-center gap-4 p-3 bg-info/5 rounded-lg border border-info/20">
                  <div className="w-2 h-2 rounded-full bg-info"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Check-in at Hotel</p>
                    <p className="text-xs text-muted-foreground">Hotel Pinewood - 1:15 PM</p>
                  </div>
                  <Badge variant="outline" className="text-info border-info/30 bg-info/5 text-xs">
                    Info
                  </Badge>
                </div>
                <div className="flex items-center gap-4 p-3 bg-warning/5 rounded-lg border border-warning/20">
                  <div className="w-2 h-2 rounded-full bg-warning"></div>
                  <div className="flex-1">
                    <p className="font-medium text-sm">Weather Alert</p>
                    <p className="text-xs text-muted-foreground">Heavy rain expected - 12:45 PM</p>
                  </div>
                  <Badge variant="outline" className="text-warning border-warning/30 bg-warning/5 text-xs">
                    Weather
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Device Status */}
          <Card className="bg-gradient-card border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Navigation className="h-5 w-5 text-accent" />
                Device Status
              </CardTitle>
              <CardDescription>GPS & connectivity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Battery className="h-4 w-4 text-success" />
                    <span className="text-sm">Battery</span>
                  </div>
                  <Badge variant="outline" className="text-success border-success/30 bg-success/5 text-xs">
                    78%
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Navigation className="h-4 w-4 text-success" />
                    <span className="text-sm">GPS</span>
                  </div>
                  <Badge variant="outline" className="text-success border-success/30 bg-success/5 text-xs">
                    Active
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Heart className="h-4 w-4 text-info" />
                    <span className="text-sm">Health Monitor</span>
                  </div>
                  <Badge variant="outline" className="text-info border-info/30 bg-info/5 text-xs">
                    Normal
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default TouristDashboard;