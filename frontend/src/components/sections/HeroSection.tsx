import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BookOpen, Users, BarChart3, MapPin, Calendar, MessageSquare, Play } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";
import DemoModal from "@/components/ui/demo-modal";

const HeroSection = () => {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);

  const features = [
    { icon: BookOpen, label: "Academic Tracking", color: "text-primary" },
    { icon: Users, label: "Attendance Management", color: "text-accent" },
    { icon: BarChart3, label: "Performance Analytics", color: "text-success" },
    { icon: MapPin, label: "Bus Tracking", color: "text-warning" },
    { icon: Calendar, label: "Events & Calendar", color: "text-primary-glow" },
    { icon: MessageSquare, label: "Parent Communication", color: "text-accent" },
  ];

  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-hero opacity-5"></div>
      
      <div className="container mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent-light text-accent-foreground text-sm font-medium">
                🚀 AI-Powered Education Management
              </div>
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Transform Your School with{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Smart Management
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Comprehensive school management system with AI-powered insights, real-time tracking, 
                and seamless communication between students, teachers, and parents.
              </p>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {features.map((feature, index) => (
                <Card 
                  key={index} 
                  className="p-4 bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-300 hover:scale-105"
                >
                  <div className="flex flex-col items-center text-center space-y-2">
                    <feature.icon className={`h-6 w-6 ${feature.color}`} />
                    <span className="text-sm font-medium text-foreground">{feature.label}</span>
                  </div>
                </Card>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-primary shadow-primary hover:shadow-large transition-all duration-300"
                onClick={() => setIsDemoModalOpen(true)}
              >
                <Play className="h-4 w-4 mr-2" />
                Request Demo
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={() => setIsDemoModalOpen(true)}
              >
                Start Free Trial
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-scale-in">
            <div className="relative rounded-2xl overflow-hidden shadow-large">
              <img 
                src={heroImage} 
                alt="Modern school management dashboard" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-primary opacity-10"></div>
            </div>
            
            {/* Floating Cards */}
            <Card className="absolute -top-6 -left-6 p-4 bg-card shadow-medium animate-fade-in">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-success rounded-full flex items-center justify-center">
                  <BarChart3 className="h-5 w-5 text-success-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">Grade Improvement</p>
                  <p className="text-xs text-muted-foreground">+23% this term</p>
                </div>
              </div>
            </Card>

            <Card className="absolute -bottom-6 -right-6 p-4 bg-card shadow-medium animate-fade-in">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
                  <Users className="h-5 w-5 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">Attendance Rate</p>
                  <p className="text-xs text-muted-foreground">94.5% average</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Demo Modal */}
      <DemoModal 
        isOpen={isDemoModalOpen} 
        onClose={() => setIsDemoModalOpen(false)} 
      />
    </section>
  );
};

export default HeroSection;