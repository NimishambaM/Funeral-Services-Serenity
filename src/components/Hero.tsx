import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { buttonVariants } from "@/components/ui/button-variants";
import heroBackground from "@/assets/hero-background.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBackground})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-3xl">
          <div className="mb-6 inline-block">
            <span className="text-gold text-sm md:text-base font-medium tracking-wide">
              We are Online
            </span>
          </div>
          
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Funeral Arrangements <br />Made Easy
          </h1>

          <div className="space-y-4 mb-8">
            <FeatureItem 
              icon="🤝"
              text="Comprehensive services with care"
            />
            <FeatureItem 
              icon="⏰"
              text="24x7, Round the clock service"
            />
            <FeatureItem 
              icon="⚙️"
              text="Customisable features"
            />
          </div>

          <Button 
            className={buttonVariants({ variant: "hero", size: "xl" })}
          >
            <Phone className="w-5 h-5" />
            Book Funeral Service Call 9845819660
          </Button>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

const FeatureItem = ({ icon, text }: { icon: string; text: string }) => (
  <div className="flex items-center gap-3">
    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gold/20 backdrop-blur-sm flex items-center justify-center text-2xl">
      {icon}
    </div>
    <p className="text-white text-lg md:text-xl font-medium">{text}</p>
  </div>
);

export default Hero;
