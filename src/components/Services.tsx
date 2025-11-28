import { Card } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      title: "Funeral Services",
      description: "Complete funeral arrangements with dignity and respect",
      icon: "⚰️",
    },
    {
      title: "Cremation Services",
      description: "Professional cremation services according to traditions",
      icon: "🔥",
    },
    {
      title: "Pandit Services",
      description: "Religious ceremonies conducted by experienced pandits",
      icon: "🙏",
    },
    {
      title: "Pre-Planning",
      description: "Plan ahead to ease the burden on your loved ones",
      icon: "📋",
    },
    {
      title: "Freezer Box",
      description: "Body preservation equipment for extended arrangements",
      icon: "❄️",
    },
    {
      title: "Transportation",
      description: "Safe and respectful transportation services",
      icon: "🚗",
    },
    {
      title: "Prayer Hall",
      description: "Peaceful venues for memorial services",
      icon: "⛪",
    },
    {
      title: "Ritual Items",
      description: "Complete arrangements for traditional ceremonies",
      icon: "🕯️",
    },
    {
      title: "Memorial Services",
      description: "Honor your loved ones with personalized tributes",
      icon: "💐",
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container px-4 md:px-6">
        {/* Support Banner */}
        <div className="bg-foreground text-background rounded-2xl p-8 md:p-12 mb-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Need Support?
          </h2>
          <p className="text-xl mb-2">Call Our Funeral Manager 24/7</p>
          <a 
            href="tel:+919845819660"
            className="text-2xl md:text-3xl font-bold hover:text-gold transition-colors"
          >
            +91 98458 19660
          </a>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index}
              className="group overflow-hidden border-border hover:border-gold transition-all duration-300 hover:shadow-medium cursor-pointer"
            >
              <div className="aspect-video relative overflow-hidden bg-gradient-warm">
                <div className="absolute inset-0 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {service.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
