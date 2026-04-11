import { Button } from "@/components/ui/button";
import Link from "next/link";
import { 
  Globe, 
  Zap, 
  Atom, 
  FileCode2, 
  Bot, 
  Brain, 
  ArrowRight 
} from "lucide-react";

// Added Lucide components as the "icon" property and a brand color for each
const courses = [
  { id: 1, name: "HTML", icon: Globe, iconColor: "text-orange-500", level: "Beginner", path: "/course/1/detail" },
  { id: 9, name: "JavaScript", icon: Zap, iconColor: "text-yellow-500", level: "Beginner", path: "/course/9/detail" },
  { id: 3, name: "React", icon: Atom, iconColor: "text-cyan-500", level: "Intermediate", path: "/course/3/detail" },
  { id: 5, name: "Python", icon: FileCode2, iconColor: "text-blue-500", level: "Beginner", path: "/course/5/detail" },
  { id: 7, name: "Generative AI", icon: Bot, iconColor: "text-purple-500", level: "Advanced", path: "/course/7/detail" },
  { id: 8, name: "Machine Learning", icon: Brain, iconColor: "text-pink-500", level: "Advanced", path: "/course/8/detail" },
];

const levelColor: Record<string, string> = {
  Beginner: "bg-green-400 text-black border-green-700",
  Intermediate: "bg-yellow-400 text-black border-yellow-700",
  Advanced: "bg-red-400 text-black border-red-700",
};

export default function FeaturedCourses() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-24">
      {/* Header */}
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="font-game text-4xl md:text-5xl font-bold tracking-wider mb-2">
          Popular
        </h2>
        <h2
          className="font-game text-5xl md:text-7xl font-bold text-yellow-400 tracking-widest"
          style={{ textShadow: "4px 4px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000" }}
        >
          Courses
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course) => {
          const IconComponent = course.icon;
          return (
            <Link href={course.path} key={course.id}>
              <div className="group border-4 border-black rounded-2xl p-6 bg-white dark:bg-zinc-900 hover:shadow-[8px_8px_0px_#000] dark:hover:shadow-[8px_8px_0px_#eab308] hover:-translate-y-2 transition-all duration-300 cursor-pointer h-full flex flex-col justify-between">
                
                {/* Top Section: Icon & Level Tag */}
                <div className="flex items-start justify-between mb-8">
                  <div className={`p-3 border-2 border-black rounded-xl bg-muted/30 group-hover:scale-110 transition-transform duration-300 ${course.iconColor}`}>
                    <IconComponent size={40} strokeWidth={2} />
                  </div>
                  <span className={`font-game text-[10px] sm:text-xs px-3 py-1.5 rounded-md border-2 uppercase tracking-wider shadow-[2px_2px_0px_#000] ${levelColor[course.level]}`}>
                    {course.level}
                  </span>
                </div>

                {/* Bottom Section: Title & CTA */}
                <div>
                  <h3 className="font-game text-2xl  mb-4 group-hover:text-primary transition-colors">
                    {course.name}
                  </h3>
                  <div className="flex items-center text-sm font-bold font-game text-muted-foreground group-hover:text-foreground transition-colors">
                    Start learning 
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                  </div>
                </div>

              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="flex justify-center mt-16">
        <Button variant="pixel" className="font-game text-xl px-10 py-8 shadow-[4px_4px_0px_#000] hover:shadow-[6px_6px_0px_#000] hover:-translate-y-1 transition-all">
          VIEW ALL COURSES
        </Button>
      </div>
    </section>
  );
}