import CyberNavigation from "@/components/CyberNavigation";
import CyberHero from "@/components/CyberHero";
import PartnersShowcase from "@/components/PartnersShowcase";
import AuthorsShowcase from "@/components/AuthorsShowcase";
import LatestNews from "@/components/LatestNews";
import CyberFooter from "@/components/CyberFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CyberNavigation />
      <main>
        <CyberHero />
        <LatestNews />
        <PartnersShowcase />
        <AuthorsShowcase />
      </main>
      <CyberFooter />
    </div>
  );
};

export default Index;