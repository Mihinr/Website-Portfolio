// Simple SVG icons to replace Heroicons
const CheckIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M5 13l4 4L19 7"
    />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M14 5l7 7m0 0l-7 7m7-7H3"
    />
  </svg>
);

const StarIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ExternalLinkIcon = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
);

// Import your project images (update the paths to match your actual image files)
import winnersImage from "../assets/images/winners.png";
import bookingzoneImage from "../assets/images/bookingzone.png";

// If you don't have images yet, you can use placeholder images from online services
// const winnersImage = "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80";
// const bookingzoneImage = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80";

const Home = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const services = [
    {
      icon: "💻",
      title: "Custom Web Development",
      description:
        "Tailored web solutions built with modern technologies to meet your specific business requirements.",
      features: ["React/Next.js", "Responsive Design", "Performance Optimized"],
    },
    {
      icon: "🛒",
      title: "E-Commerce Solutions",
      description:
        "Complete online store development with secure payment integration and inventory management.",
      features: ["Shopify/WordPress", "Payment Gateways", "Inventory System"],
    },
    {
      icon: "📱",
      title: "Mobile Applications",
      description:
        "Cross-platform mobile apps that provide seamless user experiences across all devices.",
      features: ["React Native", "iOS & Android", "App Store Deployment"],
    },
    {
      icon: "🎨",
      title: "UI/UX Design",
      description:
        "Beautiful, intuitive designs that enhance user engagement and drive conversions.",
      features: ["User Research", "Wireframing", "Prototype Testing"],
    },
    {
      icon: "🔍",
      title: "SEO Optimization",
      description:
        "Improve your search engine rankings and increase organic traffic to your website.",
      features: ["Technical SEO", "Content Strategy", "Analytics Setup"],
    },
    {
      icon: "⚡",
      title: "Maintenance & Support",
      description:
        "Ongoing website maintenance, security updates, and technical support services.",
      features: ["24/7 Monitoring", "Security Updates", "Performance Tuning"],
    },
  ];

  const projects = [
    {
      title: "Winners.lk - Badminton Company",
      description:
        "A comprehensive website for a leading badminton equipment and training company featuring product showcases, training programs, and e-commerce functionality.",
      image: winnersImage, // Using imported image
      category: "E-Commerce & Business",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      liveUrl: "https://www.winners.lk",
      features: [
        "Product Catalog & E-commerce",
        "Training Program Booking",
        "Admin Dashboard",
        "Payment Integration",
        "Responsive Design",
      ],
      results: [
        "40% increase in online sales",
        "Streamlined booking process",
        "Enhanced user experience",
      ],
    },
    {
      title: "BookingZone - Court Reservation",
      description:
        "A modern badminton court booking platform with real-time availability, online payments, and user management system for sports facilities.",
      image: bookingzoneImage, // Using imported image
      category: "Web Application",
      technologies: [
        "Next.js",
        "Firebase",
        "Stripe",
        "Tailwind CSS",
        "Google Maps API",
      ],
      liveUrl: "https://bookingzone.com",
      features: [
        "Real-time Court Availability",
        "Online Payment System",
        "User Profiles & History",
        "Admin Management Panel",
        "Mobile-Friendly Interface",
      ],
      results: [
        "Reduced manual booking by 80%",
        "Improved facility utilization",
        "Enhanced customer satisfaction",
      ],
    },
  ];

  const stats = [
    { number: "50+", label: "Projects Completed" },
    { number: "30+", label: "Happy Clients" },
    { number: "3+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" },
  ];

  return (
    <div className="pt-20 bg-black">
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center bg-gradient-to-br from-gray-900 via-black to-gray-900"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-500/10 text-blue-400 text-sm font-semibold mb-6 border border-blue-500/20">
                <StarIcon />
                <span className="ml-2">Trusted by 30+ Companies Worldwide</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                We Build{" "}
                <span className="text-blue-400">Digital Experiences</span> That
                Drive Growth
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl">
                We are a full-service web development agency creating stunning,
                high-performance websites and applications that convert visitors
                into customers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-semibold transition duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/25 flex items-center justify-center"
                >
                  View Our Work
                  <ArrowRightIcon />
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="border-2 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold transition duration-300 transform hover:scale-105"
                >
                  Get Free Consultation
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gray-800 rounded-2xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition duration-500 border border-gray-700">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-700 p-6 rounded-xl">
                    <div className="text-3xl mb-2">💻</div>
                    <h3 className="font-semibold text-white">Web Apps</h3>
                  </div>
                  <div className="bg-gray-700 p-6 rounded-xl">
                    <div className="text-3xl mb-2">📱</div>
                    <h3 className="font-semibold text-white">Mobile Apps</h3>
                  </div>
                  <div className="bg-gray-700 p-6 rounded-xl">
                    <div className="text-3xl mb-2">🛒</div>
                    <h3 className="font-semibold text-white">E-Commerce</h3>
                  </div>
                  <div className="bg-gray-700 p-6 rounded-xl">
                    <div className="text-3xl mb-2">🎨</div>
                    <h3 className="font-semibold text-white">UI/UX Design</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              We offer comprehensive web development services to help your
              business thrive in the digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2 p-8 border border-gray-800 hover:border-blue-500/30"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-sm text-gray-300"
                    >
                      <CheckIcon />
                      <span className="ml-2">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Featured Projects
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Take a look at some of our recent work that helped clients achieve
              their business goals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition duration-300 transform hover:-translate-y-2 border border-gray-700 hover:border-blue-500/30 overflow-hidden group"
              >
                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition duration-300"></div>
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <span className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm font-semibold border border-blue-500/20">
                      {project.category}
                    </span>
                    <div className="flex space-x-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-blue-400 hover:text-blue-300 text-sm font-semibold transition duration-300"
                        >
                          Live Demo
                          <ExternalLinkIcon />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-2xl font-semibold text-white mb-4">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 mb-6 text-lg">
                    {project.description}
                  </p>

                  {/* Technologies Used */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-white mb-3">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-gray-700 text-gray-300 px-3 py-1 rounded-full text-sm border border-gray-600"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-white mb-3">
                      Key Features:
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feature, featureIndex) => (
                        <li
                          key={featureIndex}
                          className="flex items-center text-gray-300"
                        >
                          <CheckIcon />
                          <span className="ml-2">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Results Achieved */}
                  <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/20">
                    <h4 className="font-semibold text-green-400 mb-2">
                      Results Achieved:
                    </h4>
                    <ul className="space-y-1">
                      {project.results.map((result, resultIndex) => (
                        <li
                          key={resultIndex}
                          className="text-green-300 text-sm"
                        >
                          • {result}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white border border-blue-400/30">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Start Your Project?
              </h3>
              <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
                Let's create something amazing together. Whether you need a
                business website, e-commerce platform, or custom web
                application, we've got you covered.
              </p>
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition duration-300 transform hover:scale-105"
              >
                Start Your Project Today
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve your business goals with
              a custom web solution.
            </p>
          </div>

          <div className="bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-700">
            <form
              action="https://formsubmit.co/mihinratnayake19@gmail.com"
              method="POST"
              className="space-y-6"
            >
              {/* FormSubmit Configuration */}
              <input
                type="hidden"
                name="_subject"
                value="New Project Inquiry - WebDev Co."
              />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input
                type="hidden"
                name="_autoresponse"
                value="Thank you for contacting WebDev Co.! We have received your message and will get back to you within 24 hours."
              />
              <input
                type="hidden"
                name="_next"
                value="http://localhost:5173/thankyou"
              />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition duration-300"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="company"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition duration-300"
                    placeholder="Your Company"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition duration-300"
                    placeholder="john@company.com"
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 transition duration-300"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="service"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Service Interested In
                </label>
                <select
                  id="service"
                  name="service"
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white transition duration-300"
                >
                  <option value="">Select a service</option>
                  <option value="web-development">Web Development</option>
                  <option value="ecommerce">E-Commerce Solutions</option>
                  <option value="mobile-apps">Mobile Applications</option>
                  <option value="ui-ux">UI/UX Design</option>
                  <option value="seo">SEO Optimization</option>
                  <option value="maintenance">Maintenance & Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Project Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400 resize-none transition duration-300"
                  placeholder="Tell us about your project requirements, timeline, and any specific features you need..."
                ></textarea>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="newsletter"
                  name="newsletter"
                  className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 focus:ring-2"
                />
                <label
                  htmlFor="newsletter"
                  className="ml-2 text-sm text-gray-300"
                >
                  Subscribe to our newsletter for web development tips and
                  company updates
                </label>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white py-4 px-6 rounded-lg font-semibold transition duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/25"
              >
                Get Free Proposal
              </button>
              <p className="text-gray-400 text-sm text-center">
                We'll get back to you within 24 hours. Your information is
                secure and will never be shared.
              </p>
            </form>

            {/* Alternative Contact Methods */}
            <div className="mt-12 pt-8 border-t border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-6 text-center">
                Other Ways to Reach Us
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl mb-2">📧</div>
                  <h4 className="font-semibold text-white mb-2">Email Us</h4>
                  <p className="text-gray-300 text-sm">hello@webdevco.com</p>
                </div>
                <div>
                  <div className="text-2xl mb-2">📞</div>
                  <h4 className="font-semibold text-white mb-2">Call Us</h4>
                  <p className="text-gray-300 text-sm">+1 (555) 123-4567</p>
                </div>
                <div>
                  <div className="text-2xl mb-2">💬</div>
                  <h4 className="font-semibold text-white mb-2">Live Chat</h4>
                  <p className="text-gray-300 text-sm">Available 9AM-6PM EST</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
