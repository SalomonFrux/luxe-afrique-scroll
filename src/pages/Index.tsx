import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Collection from "@/components/Collection";
import Story from "@/components/Story";
import ProductCarousel from "@/components/ProductCarousel";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="scroll-smooth">
      <Header />
      <Hero />
      <Collection />
      <Story />
      <ProductCarousel />
      <Footer />
    </div>
  );
};

export default Index;
