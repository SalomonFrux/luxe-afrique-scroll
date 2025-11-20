import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Collection from "@/components/Collection";
import ProductCarousel from "@/components/ProductCarousel";
import Vision from "@/components/Vision";
import WhyPlanner from "@/components/WhyPlanner";
import ServicesIntro from "@/components/ServicesIntro";
import ServicesCards from "@/components/ServicesCards";
import About from "@/components/About";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Story />
      <Vision />
      <WhyPlanner />
      <Collection />
      <ServicesIntro />
      <div id="services">
        <ServicesCards />
      </div>
      <About />
      <ProductCarousel />
    </div>
  );
};

export default Index;
