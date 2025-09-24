import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Star, Users, Clock, PlayCircle, BookOpen, Award, Calendar } from "lucide-react";

interface Course {
  title: string;
  description: string;
  instructor: string;
  rating: number;
  students: number;
  duration: string;
  level: string;
  price: string;
  image: string;
  skills: string[];
}

interface CourseDetailsProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
}

const CourseDetails = ({ course, isOpen, onClose }: CourseDetailsProps) => {
  if (!course) return null;

  const courseModules = [
    { title: "Introduction & Setup", duration: "2 hours", completed: false },
    { title: "Core Concepts", duration: "4 hours", completed: false },
    { title: "Practical Projects", duration: "8 hours", completed: false },
    { title: "Advanced Topics", duration: "6 hours", completed: false },
    { title: "Final Project", duration: "4 hours", completed: false }
  ];

  const instructorDetails = {
    bio: "Expert instructor with 10+ years of industry experience and thousands of successful students.",
    expertise: course.skills,
    studentsCount: course.students,
    coursesCount: Math.floor(Math.random() * 10) + 5
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="text-5xl">{course.image}</div>
              <div>
                <DialogTitle className="text-2xl mb-2">{course.title}</DialogTitle>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-accent text-accent" />
                    <span>{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>{course.students.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-primary mb-2">{course.price}</div>
              <Badge variant={course.level === 'Beginner' ? 'secondary' : course.level === 'Intermediate' ? 'default' : 'destructive'}>
                {course.level}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Description */}
            <div>
              <h3 className="text-xl font-semibold mb-3">About This Course</h3>
              <p className="text-muted-foreground leading-relaxed">
                {course.description}. This comprehensive course will take you from beginner to expert level, 
                providing hands-on experience with real-world projects and industry best practices.
              </p>
            </div>

            {/* What You'll Learn */}
            <div>
              <h3 className="text-xl font-semibold mb-3">What You'll Learn</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {course.skills.map((skill, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-primary" />
                    <span className="text-sm">{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Modules */}
            <div>
              <h3 className="text-xl font-semibold mb-3">Course Content</h3>
              <div className="space-y-3">
                {courseModules.map((module, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <PlayCircle className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium">{module.title}</p>
                        <p className="text-sm text-muted-foreground">{module.duration}</p>
                      </div>
                    </div>
                    <BookOpen className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Enrollment Card */}
            <div className="border rounded-lg p-6 bg-card">
              <div className="text-center mb-4">
                <div className="text-2xl font-bold text-primary mb-2">{course.price}</div>
                <p className="text-sm text-muted-foreground">One-time payment</p>
              </div>
              <Button className="w-full mb-4" size="lg">
                Enroll Now
              </Button>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>Lifetime access</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-primary" />
                  <span>Certificate of completion</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span>Community access</span>
                </div>
              </div>
            </div>

            {/* Instructor Info */}
            <div className="border rounded-lg p-6 bg-card">
              <h4 className="font-semibold mb-3">Your Instructor</h4>
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-2">
                  {course.instructor.split(' ').map(n => n[0]).join('')}
                </div>
                <p className="font-medium">{course.instructor}</p>
              </div>
              <p className="text-sm text-muted-foreground mb-4">{instructorDetails.bio}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Students:</span>
                  <span className="font-medium">{instructorDetails.studentsCount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Courses:</span>
                  <span className="font-medium">{instructorDetails.coursesCount}</span>
                </div>
              </div>
            </div>

            {/* Progress Preview */}
            <div className="border rounded-lg p-6 bg-card">
              <h4 className="font-semibold mb-3">Course Progress</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Overall Progress</span>
                    <span>0%</span>
                  </div>
                  <Progress value={0} className="h-2" />
                </div>
                <p className="text-xs text-muted-foreground">
                  Track your progress as you complete each module
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CourseDetails;