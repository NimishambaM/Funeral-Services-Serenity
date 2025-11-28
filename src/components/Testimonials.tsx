import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Nandini Prasad",
      initial: "N",
      rating: 5,
      text: "Thank you for helping my friend for funeral services in Bangalore and my friend Amala was very happy with you and your service. Medhu my friend thank you once again.",
    },
    {
      name: "Dhuruv",
      initial: "D",
      rating: 5,
      text: "I recommended Serenity to my friend who has to do funeral for his relative. I knew that my friend needed someone who would provide end-to-end service and would not leave any gaps in the work that they do. That is why Serenity seemed the perfect choice for him.",
    },
    {
      name: "K Karthik",
      initial: "K",
      rating: 5,
      text: "I was initially very confused about where to begin. It is a very overwhelming time and the last thing you would want to do is face hassles of organizing everything. Serenity made it all so much easy.",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-gradient-warm">
      <div className="container px-4 md:px-6">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">
          Testimonials
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 fill-gold text-gold"
                  />
                ))}
              </div>

              <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                {testimonial.text}
              </p>

              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 bg-primary">
                  <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                    {testimonial.initial}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-sm">{testimonial.name}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
