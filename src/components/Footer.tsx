const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "About us", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Contact us", href: "#contact" },
    { name: "Blog", href: "#" },
    { name: "Terms and Conditions", href: "#" },
    { name: "Privacy Policy", href: "#" },
  ];

  const ourServices = [
    "Funeral Arrangement",
    "Cremation Services",
    "Dead Body Transportation",
  ];

  const specialServices = [
    "Pre Planning Funeral Services",
    "Funeral Decors",
    "Freezer Box",
    "Pandit for Funeral Services",
    "Prayer Hall",
  ];

  return (
    <footer id="contact" className="bg-foreground text-background">
      <div className="container px-4 md:px-6 py-12">
        {/* Logo and Description */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="text-3xl">🕊️</div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight">
                SERENITY
              </span>
              <span className="text-sm tracking-wider opacity-80">
                Funeral Services
              </span>
            </div>
          </div>
          <p className="max-w-xl text-sm opacity-80">
            You can be confident that your loved one will find eternal peace at their funeral with Serenity at your service.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href={link.href}
                    className="text-sm opacity-80 hover:opacity-100 hover:text-gold transition-all"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2">
              {ourServices.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#services"
                    className="text-sm opacity-80 hover:opacity-100 hover:text-gold transition-all"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Special Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Special Services</h3>
            <ul className="space-y-2">
              {specialServices.map((service, index) => (
                <li key={index}>
                  <a 
                    href="#services"
                    className="text-sm opacity-80 hover:opacity-100 hover:text-gold transition-all"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm opacity-80">
              <p>Available 24/7</p>
              <a 
                href="tel:+919845819660"
                className="block hover:text-gold transition-colors font-semibold text-base"
              >
                +91 98458 19660
              </a>
              <a 
                href="mailto:support@serenityfuneral.com"
                className="block hover:text-gold transition-colors"
              >
                support@serenityfuneral.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-background/20 text-center text-sm opacity-80">
          <p>© 2024 Serenity Funeral Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
