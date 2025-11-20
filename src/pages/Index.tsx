import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Vision from "@/components/Vision";
import Collection from "@/components/Collection";
import WhyPlanner from "@/components/WhyPlanner";
import Story from "@/components/Story";
import ProductCarousel from "@/components/ProductCarousel";
import ServicesIntro from "@/components/ServicesIntro";
import ServicesCards from "@/components/ServicesCards";
import About from "@/components/About";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="scroll-smooth">
      <Header />
      <Hero />
      <Vision />
      <Collection />
      <WhyPlanner />
      <Story />
      <ProductCarousel />
      <ServicesIntro />
      <ServicesCards />
      <About />
      <Footer />
    </div>
  );
};

export default Index;
