import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ModulesSection from "@/components/sections/ModulesSection";
import CommunitySection from "@/components/sections/CommunitySection";
import LoginSection from "@/components/sections/LoginSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ModulesSection />
        <CommunitySection />
        <LoginSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
