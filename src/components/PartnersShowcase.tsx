import MavenTechLogo from "@/assets/maventech-logo.png"
import AcmSigsac from "@/assets/acm_sigsac.png";
import NanoTechXLogo from "@/assets/nano_techx_logo.png"
import { Building2 } from "lucide-react";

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
    icon: AcmSigsac,
    description: "Nurturing guardians of the digital realm bearing Unaccredited Degrees"
  },
];

const PartnersShowcase = () => {
  return (
    <section className="py-20 bg-card/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="neon-text text-primary">Trusted</span> Partners
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Collaborating with leading cybersecurity firms and technology innovators 
            to bring you comprehensive security intelligence
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {partners.map((partner, index) => {
            return (
              <div 
                key={partner.name}
                className="cyber-card group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <img src={partner.icon} alt="Maventech Logo" className="w-12 h-12 object-contain" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                        {partner.name}
                      </h3>
                    </div>
                    <p className="text-xs text-primary uppercase tracking-wider mb-2 font-medium">
                      {partner.type}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {partner.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Partnership CTA */}
        <div className="text-center mt-16">
          <div className="cyber-card inline-block">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary" />
                <span className="font-semibold">Interested in Partnership?</span>
              </div>
              <button className="text-primary hover:text-accent transition-colors font-medium">
                Contact Us →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersShowcase;