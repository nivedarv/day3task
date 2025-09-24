import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

const testimonialsData = [
  {
    name: "Alex Thompson",
    role: "Full Stack Developer at Google",
    content: "EduTech transformed my career completely. The courses are incredibly well-structured and the hands-on projects gave me the confidence to land my dream job at Google.",
    rating: 5,
    avatar: "AT",
    course: "Full Stack Web Development"
  },
  {
    name: "Maria Garcia",
    role: "Data Scientist at Microsoft",
    content: "The AI & Machine Learning course exceeded my expectations. The instructors are world-class and the community support made learning enjoyable and effective.",
    rating: 5,
    avatar: "MG",
    course: "AI & Machine Learning"
  },
  {
    name: "David Chen",
    role: "Marketing Director at Spotify",
    content: "I switched from engineering to marketing using EduTech's Digital Marketing course. The practical approach and real-world case studies were game-changers.",
    rating: 5,
    avatar: "DC",
    course: "Digital Marketing Mastery"
  },
  {
    name: "Sarah Williams",
    role: "Mobile App Developer",
    content: "As a self-taught developer, EduTech filled all the gaps in my knowledge. The mobile development course helped me build and launch three successful apps.",
    rating: 5,
    avatar: "SW",
    course: "Mobile App Development"
  },
  {
    name: "James Rodriguez",
    role: "Cybersecurity Analyst at IBM",
    content: "The cybersecurity fundamentals course gave me the foundation I needed to transition into tech. Now I'm protecting systems at one of the world's largest companies.",
    rating: 5,
    avatar: "JR",
    course: "Cybersecurity Fundamentals"
  },
  {
    name: "Emily Johnson",
    role: "Senior Data Analyst",
    content: "The data science course was incredibly comprehensive. I learned everything from statistics to advanced machine learning algorithms. Highly recommended!",
    rating: 5,
    avatar: "EJ",
    course: "Data Science & Analytics"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-secondary bg-clip-text text-transparent">
            Success Stories
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Join thousands of students who have transformed their careers with our courses
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 bg-card/80 backdrop-blur-sm border-border/50 relative overflow-hidden">
              <div className="absolute top-4 right-4 opacity-10">
                <Quote className="h-12 w-12 text-primary" />
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary/20">
                    <AvatarImage src="" alt={testimonial.name} />
                    <AvatarFallback className="bg-gradient-primary text-white font-semibold">
                      {testimonial.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-primary font-medium mt-1">
                      Completed: {testimonial.course}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Card className="max-w-2xl mx-auto p-8 bg-gradient-secondary border-0">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-4">
                Ready to Write Your Success Story?
              </h3>
              <p className="text-white/90 mb-6">
                Join our community of successful learners and start your transformation today.
              </p>
              <button className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors">
                Get Started Now
              </button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;