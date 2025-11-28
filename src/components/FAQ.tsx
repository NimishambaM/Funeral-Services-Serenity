import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQ = () => {
  const faqs = [
    {
      question: "Where do you conduct the funeral rituals?",
      answer: "The funeral rituals conduct happens according to every religion's requirements. We make sure that every one of our client's needs is taken care of. Whether it may occur at one's home, in a hall, or on open grounds. Depending on your religious or plain requirements of yours, we make arrangements in a timely fashion.",
    },
    {
      question: "What do your funeral services include?",
      answer: "Every funeral service is customized according to the needs of the client. However, our services include transportation, venue bookings, ritual organisation services, Priests, freezer boxes, ambulance and an on-ground team to assist you with your every need. For more information on our services, kindly refer to the Services page.",
    },
    {
      question: "How can I reach out to a funeral service provider?",
      answer: "There are many funeral services available in your area. One may simply search for funeral services and they will be provided with endless options. Serenity is a 24 hrs available funeral service provider. Contact and reach out to us today for peaceful funeral service arrangements.",
    },
    {
      question: "What is the range of cost for funeral service arrangements?",
      answer: "The costs of funeral services vary for every client's requirements. Funeral service costs provided by Serenity are very flexible and delivered in a timely fashion. Contact us today to know more and get a quote for our services.",
    },
    {
      question: "How to choose a funeral service provider?",
      answer: "Before choosing a funeral service, one must make sure that they have thoroughly researched their services. Look at their testimonials, ask your trusted friends and family members, contact them and fetch all the details you require. Serenity provides you with an able team of professionals trained to cater to your needs. Contact us today for funeral arrangements!",
    },
    {
      question: "Are funeral services available at night?",
      answer: "Most funeral services are available throughout the night. Serenity is available at your service 24/7 ensuring that we will be at your doorstep with a full-fledged team whenever and wherever required. We make sure that we are there for you at any hour of the day, for you and yours.",
    },
  ];

  return (
    <section id="faq" className="py-20 bg-background">
      <div className="container px-4 md:px-6">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="border border-border rounded-lg px-6 hover:border-gold transition-colors"
              >
                <AccordionTrigger className="text-left hover:text-primary py-4">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold text-sm mt-1">
                      Q{index + 1}
                    </div>
                    <span className="font-semibold">{faq.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pl-12 pr-4 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* CTA Section */}
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="bg-foreground text-background rounded-2xl p-8 md:p-12 text-center">
            <h3 className="font-serif text-2xl md:text-3xl font-bold mb-6">
              Have Any Additional Questions?
            </h3>
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3 bg-gold text-white rounded-lg font-semibold hover:bg-gold-dark transition-colors"
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
