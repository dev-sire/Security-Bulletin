import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Shield, ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen matrix-bg flex items-center justify-center">
      <div className="text-center">
        <div className="mb-8">
          <Shield className="w-24 h-24 text-primary mx-auto mb-4 animate-pulse" />
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-4">
          <span className="neon-text text-primary">404</span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
          Access Denied
        </h2>
        
        <p className="text-xl text-muted-foreground mb-8 max-w-md mx-auto">
          The requested cybersecurity intelligence could not be located in our secure database.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild variant="hero" size="lg">
            <Link to="/" className="group">
              <Home className="mr-2 w-5 h-5" />
              Return to Base
            </Link>
          </Button>
          
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => window.history.back()}
            className="group"
          >
            <ArrowLeft className="mr-2 w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Go Back
          </Button>
        </div>
        
        <div className="mt-12 cyber-card inline-block">
          <p className="text-sm text-muted-foreground">
            Error Code: <span className="text-primary font-mono">CYBER_404_NOT_FOUND</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
