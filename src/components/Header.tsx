import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Menu, X, Bell, User } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-lg font-bold text-primary">SafeTour</h1>
              <p className="text-xs text-muted-foreground">Smart Safety System</p>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <a href="#dashboard" className="text-sm font-medium hover:text-primary transition-colors">
            Tourist Dashboard
          </a>
          <a href="#authority" className="text-sm font-medium hover:text-primary transition-colors">
            Authority Portal
          </a>
          <a href="#digital-id" className="text-sm font-medium hover:text-primary transition-colors">
            Digital ID
          </a>
          <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
            Features
          </a>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-4 w-4" />
            <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs bg-destructive">
              3
            </Badge>
          </Button>
          <Button variant="ghost" size="sm">
            <User className="h-4 w-4 mr-2" />
            Login
          </Button>
          <Button size="sm" className="bg-gradient-primary text-primary-foreground">
            Emergency
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="sm"
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t bg-background">
          <nav className="container py-4 space-y-3">
            <a href="#dashboard" className="block text-sm font-medium hover:text-primary transition-colors">
              Tourist Dashboard
            </a>
            <a href="#authority" className="block text-sm font-medium hover:text-primary transition-colors">
              Authority Portal
            </a>
            <a href="#digital-id" className="block text-sm font-medium hover:text-primary transition-colors">
              Digital ID
            </a>
            <a href="#features" className="block text-sm font-medium hover:text-primary transition-colors">
              Features
            </a>
            <div className="pt-3 border-t space-y-2">
              <Button variant="outline" className="w-full">
                <User className="h-4 w-4 mr-2" />
                Login
              </Button>
              <Button className="w-full bg-gradient-primary text-primary-foreground">
                Emergency
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;