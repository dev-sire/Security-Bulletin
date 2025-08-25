import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";
import Globe from 'react-globe.gl';
import EarthNight from '@/assets/earth-night.jpg';

const CyberHero = () => {

  const shieldRing = { lat: 50, lng: 50 };

  return (
    <section className="relative min-h-screen bg-deep-black flex items-center justify-center overflow-hidden py-24">

      <div className="absolute inset-0 flex items-center justify-center blur-sm">
        <Globe
          globeImageUrl={EarthNight}
          ringsData={[shieldRing]}
          ringAltitude={0.25}
          ringColor={() => 'lightblue'}
          ringMaxRadius={200}
          ringPropagationSpeed={15}
          ringRepeatPeriod={400}
        />
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 className="text-5xl md:text-8xl font-black leading-none tracking-tight">
          <span className="block text-glow text-cyber-white">CYBER</span>
          <span className="block text-electric-blue text-glow md:text-9xl lg:text-[12rem]">TREND</span>
          <span className="block text-cyber-white text-glow">BULLETIN</span>
        </h1>

        <div className="w-48 h-px bg-gradient-to-r from-transparent via-electric-blue to-transparent mx-auto my-8"></div>

        <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-mono mb-8">
          <span className="electric-text">Unveiling the Future of Digital Security and Innovation</span>
        </p>
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
          Join the elite community of cybersecurity professionals, researchers, and innovators 
          <span className="text-electric-blue font-semibold"> #savingdigitallives</span>
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button 
            size="lg"
            className="group bg-electric-blue hover:bg-electric-blue-bright text-deep-black font-bold px-4 sm:px-8 py-2 sm:py-4 text-lg rounded-xl relative overflow-hidden"
          >
            <Terminal className="mr-3 w-6 h-6" />
            Read Latest Intelligence
            <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Button>

          <Button 
            variant="outline" 
            size="lg"
            className="group border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-deep-black px-8 py-4 text-lg rounded-xl transition-all"
          >
            Explore Archive
          </Button>
        </div>

        {/* Threat Ticker */}
        <div className="mt-16 overflow-hidden relative w-full max-w-4xl mx-auto border border-electric-blue/30 rounded-lg bg-black/40 backdrop-blur-sm p-3">
          <div className="flex items-center space-x-4 animate-marquee whitespace-nowrap text-sm font-mono text-electric-blue">
            <span className="mr-8">🔒 Latest bulletin: 2 days ago</span>
            <span className="mr-8">⚡ Next update: 01/28/2025</span>
            <span className="mr-8">🛡️ New ransomware alert released</span>
            <span className="mr-8">🚨 Zero-day patch advisory</span>
            <span className="mr-8">🌐 Threat landscape analysis published</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CyberHero;
