import dynamic from "next/dynamic";
import { Hero } from "@/components/sections/Hero";
import { Overview } from "@/components/sections/Overview";
import { WhyChoose } from "@/components/sections/WhyChoose";
import { Amenities } from "@/components/sections/Amenities";
import { Location } from "@/components/sections/Location";
import { FloorPlans } from "@/components/sections/FloorPlans";
import { SectionSkeleton } from "@/components/ui/SectionSkeleton";

const Gallery = dynamic(() => import("@/components/sections/Gallery").then((m) => m.Gallery), {
  loading: () => <SectionSkeleton />,
});
const Pricing = dynamic(() => import("@/components/sections/Pricing").then((m) => m.Pricing), {
  loading: () => <SectionSkeleton />,
});
const Testimonials = dynamic(
  () => import("@/components/sections/Testimonials").then((m) => m.Testimonials),
  { loading: () => <SectionSkeleton /> },
);
const Faq = dynamic(() => import("@/components/sections/Faq").then((m) => m.Faq), {
  loading: () => <SectionSkeleton />,
});
const Contact = dynamic(() => import("@/components/sections/Contact").then((m) => m.Contact), {
  loading: () => <SectionSkeleton />,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Overview />
      <WhyChoose />
      <Amenities />
      <Location />
      <FloorPlans />
      <Gallery />
      <Pricing />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
