import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Users, Award, BookOpen } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary/20 blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-secondary/20 blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-white via-white to-accent bg-clip-text text-transparent">
            Learn Without Limits
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
            Transform your career with cutting-edge courses from industry experts. 
            Master new skills, build amazing projects, and join a community of learners.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="hero" size="lg" className="text-lg px-8 py-4">
              <Play className="mr-2 h-5 w-5" />
              Start Learning Now
            </Button>
            <Button variant="secondary" size="lg" className="text-lg px-8 py-4">
              Browse Courses
            </Button>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300">
              <Users className="h-8 w-8 text-accent mb-4 mx-auto" />
              <h3 className="text-2xl font-bold text-white mb-2">50K+</h3>
              <p className="text-white/80">Active Students</p>
            </Card>
            <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300">
              <BookOpen className="h-8 w-8 text-accent mb-4 mx-auto" />
              <h3 className="text-2xl font-bold text-white mb-2">300+</h3>
              <p className="text-white/80">Expert Courses</p>
            </Card>
            <Card className="p-6 bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300">
              <Award className="h-8 w-8 text-accent mb-4 mx-auto" />
              <h3 className="text-2xl font-bold text-white mb-2">95%</h3>
              <p className="text-white/80">Success Rate</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;