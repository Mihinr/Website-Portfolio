import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";
import Footer from "../components/footer";

// Simple SVG icons
const CheckCircleIcon = () => (
  <svg
    className="w-16 h-16"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
);

const ArrowLeftIcon = () => (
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
      d="M10 19l-7-7m0 0l7-7m-7 7h18"
    />
  </svg>
);

const EnvelopeIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg
    className="w-6 h-6"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>
);

const ThankYou = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const handleBackToHome = () => {
    navigate("/");
  };

  const nextSteps = [
    {
      step: 1,
      title: "Initial Review",
      description: "We'll review your project requirements within 24 hours",
      timeline: "Within 24 hours",
    },
    {
      step: 2,
      title: "Free Consultation",
      description: "Schedule a call to discuss your project in detail",
      timeline: "1-2 business days",
    },
    {
      step: 3,
      title: "Proposal Delivery",
      description: "Receive a detailed project proposal with timeline and cost",
      timeline: "2-3 business days",
    },
    {
      step: 4,
      title: "Project Kickoff",
      description: "Start your project with our dedicated development team",
      timeline: "Within 1 week",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              {/* Success Icon */}
              <div className="flex justify-center mb-6">
                <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircleIcon />
                </div>
              </div>

              {/* Main Message */}
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                Thank You!
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                We've received your project inquiry and will get back to you
                within 24 hours.
              </p>

              {/* Confirmation Details */}
              <div className="bg-blue-50 rounded-2xl p-6 mb-8">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  What Happens Next?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <EnvelopeIcon />
                      <div>
                        <p className="font-semibold text-gray-800">
                          Confirmation Email
                        </p>
                        <p className="text-gray-600 text-sm">
                          Check your inbox for a confirmation email
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <PhoneIcon />
                      <div>
                        <p className="font-semibold text-gray-800">
                          Expert Review
                        </p>
                        <p className="text-gray-600 text-sm">
                          Our team is reviewing your requirements
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full text-sm flex items-center justify-center mt-1 mr-3">
                        1
                      </span>
                      <div>
                        <p className="font-semibold text-gray-800">
                          Quick Response
                        </p>
                        <p className="text-gray-600 text-sm">
                          We'll contact you within 24 hours
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full text-sm flex items-center justify-center mt-1 mr-3">
                        2
                      </span>
                      <div>
                        <p className="font-semibold text-gray-800">
                          Free Consultation
                        </p>
                        <p className="text-gray-600 text-sm">
                          Schedule a call to discuss your project
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Next Steps Timeline */}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6">
                  Your Project Journey
                </h3>
                <div className="space-y-4">
                  {nextSteps.map((step) => (
                    <div
                      key={step.step}
                      className="flex items-start space-x-4 bg-white border border-gray-200 rounded-xl p-4"
                    >
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                        {step.step}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800">
                          {step.title}
                        </h4>
                        <p className="text-gray-600 text-sm mb-1">
                          {step.description}
                        </p>
                        <p className="text-blue-600 text-sm font-semibold">
                          {step.timeline}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleBackToHome}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center"
                >
                  <ArrowLeftIcon />
                  <span className="ml-2">Back to Home</span>
                </button>
                <a
                  href="/#projects"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-4 rounded-lg font-semibold transition duration-300 transform hover:scale-105 text-center"
                >
                  View More Projects
                </a>
              </div>

              {/* Emergency Contact */}
              <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                <p className="text-yellow-800 text-sm">
                  <strong>Need immediate assistance?</strong> Call us directly
                  at{" "}
                  <a
                    href="tel:+15551234567"
                    className="underline hover:text-yellow-900"
                  >
                    +1 (555) 123-4567
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Resources Section */}
        <section className="py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              While You Wait...
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📚</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Case Studies
                </h3>
                <p className="text-gray-600 mb-4">
                  Explore our successful projects and see how we've helped
                  businesses like yours.
                </p>
                <a
                  href="/#projects"
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                >
                  View Case Studies →
                </a>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">💡</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Our Process
                </h3>
                <p className="text-gray-600 mb-4">
                  Learn about our development methodology and how we ensure
                  project success.
                </p>
                <a
                  href="/#services"
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                >
                  Learn More →
                </a>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⭐</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  Client Reviews
                </h3>
                <p className="text-gray-600 mb-4">
                  Read what our clients say about working with us and the
                  results we've delivered.
                </p>
                <a
                  href="/#testimonials"
                  className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
                >
                  Read Reviews →
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default ThankYou;
