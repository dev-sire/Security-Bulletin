import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal, Zap } from "lucide-react";

const CyberHero = () => {

  return (
    <section className="relative min-h-screen hero-bg flex items-center justify-center overflow-hidden py-20">
      {/* Digital Rain Effect */}
      <div className="digital-rain"></div>
      
      {/* Binary Pattern Background */}
      <div className="absolute inset-0 binary-pattern"></div>
      
      {/* Grid Lines */}
      <div className="absolute inset-0 grid-lines opacity-30"></div>
      
      {/* Geometric Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Corner Brackets */}
        <div className="absolute top-10 left-10 w-16 h-16 border-l-2 border-t-2 border-electric-blue opacity-60"></div>
        <div className="absolute top-10 right-10 w-16 h-16 border-r-2 border-t-2 border-electric-blue opacity-60"></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 border-l-2 border-b-2 border-electric-blue opacity-60"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 border-r-2 border-b-2 border-electric-blue opacity-60"></div>
        
        {/* Central Cross Lines */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-electric-blue/30 to-transparent"></div>
        <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-electric-blue/20 to-transparent"></div>
        
        {/* Floating Circuit Elements */}
        <div className="absolute top-1/4 left-1/4 w-3 h-3 border border-electric-blue-bright rounded-full animate-electric-pulse"></div>
        <div className="absolute bottom-1/3 right-1/3 w-2 h-2 bg-cyber-green rounded-full animate-electric-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-4 h-4 border border-electric-blue rotate-45 animate-electric-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          
          {/* Main Title */}
          <div className="mx-auto pt-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-5xl md:text-8xl font-black mb-6 leading-none">
              <span className="block text-cyber-white">CYBER</span>
              <span className="block holographic md:text-9xl lg:text-[12rem]">TREND</span>
              <span className="block text-cyber-white">BULLETIN</span>
            </h1>
            
            <div className="w-32 h-px bg-gradient-to-r from-transparent via-electric-blue to-transparent mx-auto mb-8"></div>
          </div>
          
          {/* Tagline with Terminal Effect */}
          <div className="mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-mono">
              <span className="electric-text">Unveiling the Future of Digital Security and Innovation</span>
              <span className="terminal-cursor ml-1 inline-block"> </span>
            </p>
            <p className="text-base md:text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Join the elite community of cybersecurity professionals, researchers, and innovators 
              <span className="text-electric-blue font-semibold"> #savingdigitallives</span>
            </p>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-20 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Button 
              size="lg"
              className="group bg-electric-blue hover:bg-electric-blue-bright text-deep-black font-bold px-4 sm:px-8 py-2 sm:py-4 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-electric-blue/20"
            >
              <Terminal className="mr-3 w-6 h-6" />
              Read Latest Intelligence
              <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              size="sm"
              className="group border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-deep-black px-8 py-4 text-lg transition-all duration-300 hover:scale-105"
            >
              Explore Archive
            </Button>
          </div>
          
          {/* Live Status */}
          <div className="inline-flex items-center flex-col sm:flex-row sm:gap-4 cyber-card p-6 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-electric-blue rounded-full animate-electric-pulse"></div>
              <span className="text-electric-blue font-bold font-mono">LIVE</span>
            </div>
            <div className="w-px h-6 bg-border"></div>
            <span className="text-sm font-mono text-muted-foreground">
              Latest bulletin published • 2 days ago
            </span>
            <div className="w-px h-6 bg-border"></div>
            <span className="text-sm font-mono text-electric-blue">
              Next: 01/28/2025
            </span>
          </div>
        </div>
      </div>
      
      {/* Ambient Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 border border-electric-blue/20 rounded-full animate-electric-pulse opacity-30" style={{ animationDelay: '3s' }}></div>
      <div className="absolute bottom-32 right-32 w-24 h-24 border border-cyber-green/30 rounded-full animate-electric-pulse opacity-40" style={{ animationDelay: '4s' }}></div>
    </section>
  );
};

export default CyberHero;