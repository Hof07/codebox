'use client'

import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import Link from "next/link";
import { useUser, UserButton } from "@clerk/nextjs";

const courses = [
  {
    id: 1,
    name: "HTML",
    desc: "Learn the fundamentals of HTML and build the structure of modern web pages.",
    path: "/course/1/detail",
  },
  {
    id: 2,
    name: "CSS",
    desc: "Master CSS to style and design responsive, visually appealing web layouts.",
    path: "/course/2/detail",
  },
  {
    id: 3,
    name: "React",
    desc: "Build dynamic and interactive web applications using the React JavaScript library.",
    path: "/course/3/detail",
  },
  {
    id: 4,
    name: "React Advanced",
    desc: "Deep dive into advanced React concepts including hooks, state management, performance optimization, and architectural patterns.",
    path: "/course/4/detail",
  },
  {
    id: 8,
    name: "Machine Learning",
    desc: "Understand ML concepts, algorithms, data preprocessing, model training, evaluation, and deployment.",
    path: "/course/8/detail",
  },
  {
    id: 5,
    name: "Python",
    desc: "Learn Python programming from basics to intermediate level, covering logic building, functions, and real-world applications.",
    path: "/course/5/detail",
  },
  {
    id: 6,
    name: "Python Advanced",
    desc: "Master advanced Python concepts such as OOP, modules, APIs, data processing, and automation.",
    path: "/course/6/detail",
  },
  {
    id: 7,
    name: "Generative AI",
    desc: "Explore prompt engineering, LLMs, embeddings, image generation, and build GenAI-powered applications.",
    path: "/course/7/detail",
  },
  {
    id: 9,
    name: "JavaScript",
    desc: "Learn core JavaScript concepts, asynchronous programming, DOM manipulation, and modern ES6+ features.",
    path: "/course/9/detail",
  },
];

function Header() {
  const { isSignedIn } = useUser();

  return (
    <div className="p-4 max-w-7xl flex justify-between items-center w-full">
      <div className="flex gap-2 items-center">
        <Image src={"/logo_app.png"} alt="logo" height={40} width={40} />
        <h2 className="text-3xl font-game">CodeBox</h2>
      </div>

      {/* Nav */}
      <NavigationMenu>
        <NavigationMenuList className="gap-4">
          <NavigationMenuItem>
            <NavigationMenuTrigger>Courses</NavigationMenuTrigger>
            <NavigationMenuContent className="overflow-y-auto max-h-[400px]">
              <ul className="grid grid-cols-2 gap-2 p-4 w-[700px]">
                {courses.map((course) => (
                  <li key={course.id}>
                    <NavigationMenuLink>
                      <Link
                        href={course.path}
                        className="block rounded-md p-3 hover:bg-accent hover:text-accent-foreground transition-colors h-full"
                      >
                        <div className="font-medium text-sm mb-1">
                          {course.name}
                        </div>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {course.desc}
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link
                href="/projects"
                className="px-4 py-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
              >
                Projects
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link
                href="/pricing"
                className="px-4 py-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
              >
                Pricing
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link
                href="/contact"
                className="px-4 py-2 hover:bg-accent hover:text-accent-foreground rounded-md transition-colors"
              >
                Contact Us
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      {/* Auth Section */}
      {isSignedIn ? (
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button className="font-game text-2xl" variant={"pixel"}>
              Dashboard
            </Button>
          </Link>
          {/* <UserButton afterSignOutUrl="/" /> */}
          <UserButton />
        </div>
      ) : (
        <Link href="/sign-up">
          <Button className="font-game text-2xl" variant={"pixel"}>
            Signup
          </Button>
        </Link>
      )}
    </div>
  );
}

export default Header;