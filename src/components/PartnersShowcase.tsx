import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import MavenTechLogo from "@/assets/maventech-logo.png";
import NanoTechXLogo from "@/assets/nano_techx_logo.png";
import AcmSigsacLogo from "@/assets/acm_sigsac.png";

const PartnersShowcase = () => {

  const partners = [
    {
      name: "Maventech (SMC-PVT) LTD",
      type: "IT & Cybersecurity Company",
      icon: MavenTechLogo,
      description: "Advanced threat detection and response solutions"
    },
    {
      name: "NanoTechx",
      type: "Cybersecurity & Penetration Testing",
      icon: NanoTechXLogo,
      description: "Enterprise data protection and encryption services"
    },
    {
      name: "ACM SIGSAC DUET",
      type: "Student Society of DUET Cybersecurity Department",
      icon: AcmSigsacLogo,
      description: "Nurturing guardians of the digital realm bearing Unaccredited Degrees"
    },
  ];

  return (
    <section id="partners" className="py-20 bg-card/30 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 grid-lines opacity-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="w-2 h-2 bg-electric-blue rounded-full animate-electric-pulse"></div>
            <span className="text-sm uppercase tracking-wider text-electric-blue font-mono">
              Trusted Partners
            </span>
            <div className="w-8 h-px bg-gradient-to-r from-electric-blue to-transparent"></div>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-cyber-white mb-6">
            INDUSTRY <span className="electric-title">ALLIANCE</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-mono">
            Collaborating with leading cybersecurity firms to advance digital defense capabilities
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {partners.map((partner, index) => {
            return (
              <div 
                key={partner.name} 
                className="cyber-card p-6 text-center group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="mb-4 flex justify-center">
                  <div className="p-4 bg-electric-blue/10 rounded-lg group-hover:bg-electric-blue/20 transition-all duration-300 group-hover:scale-110">
                    <img src={partner.icon} className="w-8 h-8 text-electric-blue group-hover:text-electric-blue-bright transition-colors" />
                  </div>
                </div>

                {/* Partner Info */}
                <h3 className="text-lg font-bold text-cyber-white mb-2 group-hover:text-electric-blue transition-colors">
                  {partner.name}
                </h3>
                
                <div className="text-xs text-electric-blue font-mono uppercase tracking-wider mb-3">
                  {partner.type}
                </div>
                
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {partner.description}
                </p>

                {/* Decorative Line */}
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-electric-blue to-transparent mx-auto mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Partnership CTA */}
        <div className="text-center cyber-card p-8 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
          <h3 className="text-2xl font-bold text-cyber-white mb-4">
            Join Our <span className="electric-title">Security Alliance</span>
          </h3>
          <p className="text-muted-foreground mb-6 font-mono max-w-2xl mx-auto">
            Partner with CyberTrend Bulletin to expand your reach in the cybersecurity community 
            and contribute to advancing digital security research.
          </p>
          <Button 
            size="lg"
            className="group bg-transparent border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-deep-black px-8 py-4 transition-all duration-300 hover:scale-105"
          >
            <Shield className="mr-3 w-5 h-5" />
            Contact Us
            <div className="ml-3 w-5 h-5 border border-electric-blue rounded-full group-hover:bg-deep-black transition-colors"></div>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PartnersShowcase;