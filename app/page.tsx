import { Button } from "@/components/ui/button";
import Header from "./_components/Header";
import Hero from "./_components/Hero";
import FeaturedCourses from "./_components/FeaturedCourses";
import TechUniverse from "./_components/Hero3D";
import PlayerReviews from "./_components/PlayerReviews";
import LiveCodeTerminal from "./_components/LiveCodeTerminal";
import Footer from "./_components/Footer";
// import HeroD from './_components/Hero3D'


export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Header */}
      <Header />
      
      {/* hero */}
      <Hero />

      <FeaturedCourses />


      {/* <Hero3D /> */}
      {/* <Hero */}
      <TechUniverse />

      <PlayerReviews />

      <LiveCodeTerminal />

      <Footer />
      
    </div>
  );
}
