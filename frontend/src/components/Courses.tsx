import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Star, TrendingUp } from "lucide-react";
import { useState } from "react";
import CourseDetails from "./CourseDetails";

const coursesData = [
  {
    title: "Full Stack Web Development",
    description: "Master modern web development with React, Node.js, and MongoDB",
    instructor: "Sarah Johnson",
    rating: 4.9,
    students: 12500,
    duration: "40 hours",
    level: "Intermediate",
    price: "$89",
    image: "💻",
    skills: ["React", "Node.js", "MongoDB", "TypeScript"]
  },
  {
    title: "AI & Machine Learning",
    description: "Build intelligent applications with Python, TensorFlow, and PyTorch",
    instructor: "Dr. Michael Chen",
    rating: 4.8,
    students: 8200,
    duration: "35 hours",
    level: "Advanced",
    price: "$129",
    image: "🤖",
    skills: ["Python", "TensorFlow", "PyTorch", "Neural Networks"]
  },
  {
    title: "Digital Marketing Mastery",
    description: "Complete guide to modern digital marketing and growth strategies",
    instructor: "Emma Rodriguez",
    rating: 4.7,
    students: 15600,
    duration: "25 hours",
    level: "Beginner",
    price: "$69",
    image: "📱",
    skills: ["SEO", "Social Media", "Analytics", "Content Marketing"]
  },
  {
    title: "Data Science & Analytics",
    description: "Transform data into insights with Python, R, and advanced statistics",
    instructor: "James Wilson",
    rating: 4.9,
    students: 9800,
    duration: "45 hours",
    level: "Intermediate",
    price: "$99",
    image: "📊",
    skills: ["Python", "R", "SQL", "Statistics"]
  },
  {
    title: "Mobile App Development",
    description: "Create stunning mobile apps for iOS and Android with React Native",
    instructor: "Lisa Park",
    rating: 4.8,
    students: 7400,
    duration: "38 hours",
    level: "Intermediate",
    price: "$79",
    image: "📱",
    skills: ["React Native", "JavaScript", "Firebase", "App Store"]
  },
  {
    title: "Cybersecurity Fundamentals",
    description: "Protect systems and networks with ethical hacking and security practices",
    instructor: "Robert Kumar",
    rating: 4.6,
    students: 5600,
    duration: "30 hours",
    level: "Beginner",
    price: "$89",
    image: "🔒",
    skills: ["Network Security", "Ethical Hacking", "Cryptography", "Risk Assessment"]
  }
];

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState<typeof coursesData[0] | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const handleCourseSelect = (course: typeof coursesData[0]) => {
    setSelectedCourse(course);
    setIsDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setSelectedCourse(null);
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Featured Courses
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose from our most popular courses designed to accelerate your career growth
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-card transition-all duration-300 hover:-translate-y-2 bg-card/50 backdrop-blur-sm border-border/50 cursor-pointer"
              onClick={() => handleCourseSelect(course)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{course.image}</div>
                  <Badge variant={course.level === 'Beginner' ? 'secondary' : course.level === 'Intermediate' ? 'default' : 'destructive'}>
                    {course.level}
                  </Badge>
                </div>
                <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">
                  {course.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {course.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {course.skills.slice(0, 3).map((skill, skillIndex) => (
                    <Badge key={skillIndex} variant="outline" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  {course.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{course.skills.length - 3} more
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                    <p className="text-2xl font-bold text-primary">{course.price}</p>
                  </div>
                  <Button 
                    variant="default" 
                    className="ml-auto"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCourseSelect(course);
                    }}
                  >
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8">
            <TrendingUp className="mr-2 h-5 w-5" />
            View All Courses
          </Button>
        </div>
        
        <CourseDetails 
          course={selectedCourse}
          isOpen={isDetailsOpen}
          onClose={handleCloseDetails}
        />
      </div>
    </section>
  );
};

export default Courses;