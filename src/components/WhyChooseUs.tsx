import ceremonyBackground from "@/assets/ceremony-background.jpg";

const WhyChooseUs = () => {
  const features = [
    {
      icon: "👥",
      title: "Versatile Team",
      description: "A team that delivers services with both empathy and expertise.",
    },
    {
      icon: "⚡",
      title: "Prompt Services",
      description: "Equipped to handle need-of-the-hour requirements with quick action.",
    },
    {
      icon: "📝",
      title: "Convenient Procedures",
      description: "Easy and hassle-free paperwork and booking procedures for venues and services.",
    },
  ];

  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${ceremonyBackground})` }}
      >
        <div className="absolute inset-0 bg-foreground/80 backdrop-blur-sm" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-card/95 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-medium">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-4">
              Trouble Planning? We're Here To Help!
            </h2>
            <p className="text-center text-muted-foreground mb-12 text-lg">
              Get in touch with Serenity. Experience Care meet Sanctity!
            </p>

            <div className="space-y-8">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex gap-4 items-start group"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center text-3xl group-hover:bg-gold/20 transition-colors">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-xl mb-2 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
