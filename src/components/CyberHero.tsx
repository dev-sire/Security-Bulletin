import React, { useEffect, useRef } from 'react';
import { Shield, Terminal, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

// Assuming these are available from a UI library like shadcn/ui
// and that Tailwind is configured with custom colors and animations.

const CyberHero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles = [];
    const particleCount = 200;

    // A function to create particles with varying properties
    const createParticles = () => {
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 2 + 0.5,
          opacity: Math.random(),
        });
      }
    };

    const drawParticles = () => {
      ctx.fillStyle = 'rgba(100, 255, 218, 0.4)'; // A cyber green color
      particles.forEach(p => {
        ctx.globalAlpha = p.opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const updateParticles = () => {
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        
        // Wrap particles around the screen
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;
      });
    };

    const drawCircuitLines = (time) => {
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.2;
      const gridSize = 50;
      const offset = (time * 0.05) % gridSize;

      // Vertical lines
      for (let x = 0; x < width; x += gridSize) {
        ctx.strokeStyle = `rgba(50, 205, 50, ${Math.sin(x * 0.01 + time * 0.005) * 0.2 + 0.1})`;
        ctx.beginPath();
        ctx.moveTo(x + offset, 0);
        ctx.lineTo(x + offset, height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y < height; y += gridSize) {
        ctx.strokeStyle = `rgba(0, 191, 255, ${Math.cos(y * 0.01 + time * 0.005) * 0.2 + 0.1})`;
        ctx.beginPath();
        ctx.moveTo(0, y - offset);
        ctx.lineTo(width, y - offset);
        ctx.stroke();
      }
    };

    let animationFrameId;
    const animate = (time) => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw a dark, transparent overlay for a glow effect
      ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
      ctx.fillRect(0, 0, width, height);

      drawCircuitLines(time);
      updateParticles();
      drawParticles();

      animationFrameId = requestAnimationFrame(animate);
    };
    
    // Handle resizing the canvas
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener('resize', handleResize);
    createParticles();
    animate(0);

    // Clean up function
    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Dynamic Animated Canvas Background */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0"></canvas>
      
      {/* Content Wrapper */}
      <div className="relative z-10 w-full">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-full md:max-w-6xl mx-auto pt-6 text-center">
            {/* Main Title Section */}
            <div className="mb-8 animate-fade-in-up">
              <div className="inline-flex items-center gap-2 mb-4 pulse-cyber rounded-full px-4 py-2 bg-background/50 border border-primary/20 backdrop-blur-sm">
                <Shield className="w-6 h-6 text-primary" />
                <span className="text-sm uppercase tracking-wider text-muted-foreground">
                  Digital Security Intelligence
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
                <span className="text-foreground">Cyber </span>
                <span className="text-primary">Trend</span>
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
              <Button variant="outline" size="lg" className="group" asChild>
                <a href="/archive">
                  <Terminal className="mr-2 w-5 h-5" />
                  View Publications Archive
                </a>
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
      </div>
    </section>
  );
};

export default CyberHero;