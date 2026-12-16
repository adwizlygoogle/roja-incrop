import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProjectOverview from "@/components/ProjectOverview";
import ProjectAmenities from "@/components/ProjectAmenities";
import ProjectPrice from "@/components/ProjectPrice";
import FloorPlans from "@/components/FloorPlans";
import Location from "@/components/Location";
import ProjectGallery from "@/components/ProjectGallery";
import Reviews from "@/components/Reviews";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProjectOverview />
        <ProjectAmenities />
         <ProjectPrice />
        <FloorPlans />
        <Location />
        <ProjectGallery />
        <Reviews />


      
      </main>
    </>
  );
}