import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Zap, 
  Trophy, 
  Users, 
  Clock, 
  Smartphone, 
  BookOpen, 
  Award, 
  Globe,
  MessageCircle,
  PlayCircle
} from "lucide-react";

const featuresData = [
  {
    icon: PlayCircle,
    title: "Interactive Video Lessons",
    description: "Engage with high-quality video content featuring real-world projects and hands-on coding exercises.",
    gradient: "from-primary to-secondary"
  },
  {
    icon: Users,
    title: "Expert Instructors",
    description: "Learn from industry professionals with years of experience at top tech companies and startups.",
    gradient: "from-secondary to-accent"
  },
  {
    icon: Award,
    title: "Industry Certificates",
    description: "Earn recognized certificates that boost your career prospects and validate your skills to employers.",
    gradient: "from-accent to-primary"
  },
  {
    icon: Clock,
    title: "Learn at Your Pace",
    description: "Access courses 24/7 and learn at your own speed with lifetime access to all course materials.",
    gradient: "from-primary to-secondary"
  },
  {
    icon: Smartphone,
    title: "Mobile Learning",
    description: "Continue learning on-the-go with our mobile-optimized platform and offline download feature.",
    gradient: "from-secondary to-accent"
  },
  {
    icon: MessageCircle,
    title: "Community Support",
    description: "Join thousands of learners in our vibrant community forums and get help when you need it.",
    gradient: "from-accent to-primary"
  },
  {
    icon: Trophy,
    title: "Skill Assessments",
    description: "Test your knowledge with interactive quizzes and coding challenges throughout your learning journey.",
    gradient: "from-primary to-secondary"
  },
  {
    icon: Globe,
    title: "Global Recognition",
    description: "Our certificates are recognized worldwide by leading companies and educational institutions.",
    gradient: "from-secondary to-accent"
  },
  {
    icon: BookOpen,
    title: "Rich Learning Resources",
    description: "Access supplementary materials, code samples, and bonus content to enhance your learning experience.",
    gradient: "from-accent to-primary"
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Why Choose EduTech?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We provide everything you need to master new skills and advance your career with confidence
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresData.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-card transition-all duration-300 hover:-translate-y-1 bg-card/80 backdrop-blur-sm border-border/50">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
        
        {/* CTA Section */}
        <div className="text-center mt-16">
          <Card className="max-w-4xl mx-auto p-8 bg-gradient-primary border-0">
            <div className="text-center">
              <Zap className="h-16 w-16 text-white mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-white mb-4">
                Ready to Transform Your Career?
              </h3>
              <p className="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
                Join thousands of successful graduates who have advanced their careers with our proven learning methodology.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors">
                  Start Your Journey
                </button>
                <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                  Explore Courses
                </button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Features;