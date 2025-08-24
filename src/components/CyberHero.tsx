import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Terminal } from "lucide-react";

const CyberHero = () => {
  return (
    <section className="relative min-h-screen matrix-bg flex items-center justify-center overflow-hidden">
      {/* Geometric Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
        
        {/* Diagonal Lines */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
          <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent"></div>
          <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent"></div>
          <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-cyber-green/20 to-transparent"></div>
        </div>
        
        {/* Floating Dots */}
        <div className="absolute top-20 left-20 w-2 h-2 bg-primary/40 rounded-full animate-cyber-float"></div>
        <div className="absolute top-32 right-32 w-1 h-1 bg-accent/60 rounded-full animate-cyber-float" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-40 left-40 w-3 h-3 bg-cyber-green/30 rounded-full animate-cyber-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 right-20 w-2 h-2 bg-primary/50 rounded-full animate-cyber-float" style={{ animationDelay: '1.5s' }}></div>
        
        {/* Corner Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border-l-2 border-t-2 border-primary/30"></div>
        <div className="absolute top-10 right-10 w-20 h-20 border-r-2 border-t-2 border-accent/30"></div>
        <div className="absolute bottom-10 left-10 w-20 h-20 border-l-2 border-b-2 border-cyber-green/30"></div>
        <div className="absolute bottom-10 right-10 w-20 h-20 border-r-2 border-b-2 border-primary/30"></div>
        
        {/* Circuit-like lines */}
        <div className="absolute top-1/2 left-0 w-32 h-px bg-primary/20"></div>
        <div className="absolute top-1/2 left-32 w-px h-8 bg-primary/20"></div>
        <div className="absolute top-1/2 right-0 w-32 h-px bg-accent/20"></div>
        <div className="absolute top-1/2 right-32 w-px h-8 bg-accent/20"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          {/* Main Title */}
          <div className="mb-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 mb-4 pulse-cyber">
              <Shield className="w-8 h-8 text-primary" />
              <span className="text-sm uppercase tracking-wider text-muted-foreground">
                Digital Security Intelligence
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
              <span className="block text-foreground">Cyber</span>
              <span className="block text-primary">Trend</span>
              <span className="block text-foreground">Bulletin</span>
            </h1>
          </div>
          
          {/* Subtitle */}
          <div className="mb-12 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Your premier source for cutting-edge cybersecurity research, expert insights, 
              and the latest threat intelligence. Join the community that's 
              <span className="text-primary font-semibold"> #savingdigitallives</span>
            </p>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button variant="hero" size="lg" className="group">
              Explore Latest Research
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="group">
              <Terminal className="mr-2 w-5 h-5" />
              View Publications Archive
            </Button>
          </div>
          
          {/* Status Badge */}
          <div className="inline-flex items-center gap-3 cyber-card px-6 py-3 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">
              <span className="text-primary">Live</span> • Latest bulletin published 2 days ago
            </span>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-16 h-16 border border-primary/30 rounded-full animate-cyber-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-20 right-10 w-12 h-12 border border-accent/30 rounded-full animate-cyber-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-5 w-8 h-8 border border-cyber-green/30 rounded-full animate-cyber-float" style={{ animationDelay: '1.5s' }}></div>
    </section>
  );
};

export default CyberHero;