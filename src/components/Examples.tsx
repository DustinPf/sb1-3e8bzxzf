import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const Examples: React.FC = () => {
  const examples = [
    {
      image: "https://h2seblyd2i.ufs.sh/f/Lgy9kOJFUrBgFs9VcEnWqiPQD4wU8vsCJVu7Nrfdjnp9MtSy",
      title: "Python Group AI",
      url: "https://ai.python-group.com",
      category: "Künstliche Intelligenz",
      description: "Innovative KI-Lösungen für Unternehmen: Website-Chatbots, KI-gestützte Anrufagenten und intelligente Prozessautomatisierung."
    },
    {
      image: "https://h2seblyd2i.ufs.sh/f/Lgy9kOJFUrBg80pbgsKQpKATYqm1oUclkyEVM6HP9vbGr34D",
      title: "VonGrase",
      url: "https://vongrase.de",
      category: "Restaurant und Catering",
      description: "Einladende Website mit Produktgalerie und Integration von Google Maps."
    },
    {
      image: "https://h2seblyd2i.ufs.sh/f/Lgy9kOJFUrBg75a7kvTfWEnIAMCRpb6mBKziqax9NJGPhQk2",
      title: "Python Group",
      category: "Digital Marketing",
      description: "Moderne Website für einen digitalen Dienstleister mit Fokus auf Marketing und Social Media."
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-rotate examples every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % examples.length);
    }, 5000); // Reduced from default to 5 seconds

    return () => clearInterval(timer);
  }, [examples.length]);

  const nextExample = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % examples.length);
  };

  const prevExample = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + examples.length) % examples.length);
  };

  const testimonials = [
    {
      name: "Python Group",
      business: "Digital Marketing Agentur",
      content: "WebseiteJetzt hat unsere Vision perfekt umgesetzt! Die Website ist nicht nur optisch beeindruckend, sondern auch technisch erstklassig. Die schnelle Umsetzung und das faire Preis-Leistungs-Verhältnis haben uns absolut überzeugt. Ein echter Game-Changer für unser Business!"
    },
    {
      name: "WebseiteJetzt",
      business: "Ehrenamtlicher Partner des Schönebecker Solecups",
      content: "Als ehrenamtlicher Partner des Schönebecker Solecups unterstützen wir die Veranstaltung mit unserer Expertise im Bereich Webentwicklung. Wir sind stolz darauf, einen Beitrag zu diesem wichtigen regionalen Sportevent leisten zu können."
    }
  ];

  return (
    <section id="examples" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Unsere Arbeiten sprechen für sich
          </h2>
          <p className="text-xl text-gray-600">
            Entdecken Sie, wie wir verschiedenen Unternehmen zu einem professionellen Online-Auftritt verholfen haben.
          </p>
        </div>
        
        <div className="relative max-w-5xl mx-auto mb-20">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2">
                <img 
                  src={examples[currentIndex].image} 
                  alt={examples[currentIndex].title} 
                  className="w-full h-full object-cover"
                  style={{ maxHeight: '400px' }}
                />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <span className="text-sm font-medium text-emerald-600 mb-2">
                  {examples[currentIndex].category}
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {examples[currentIndex].url ? (
                    <a 
                      href={examples[currentIndex].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-emerald-600 transition-colors"
                    >
                      {examples[currentIndex].title}
                    </a>
                  ) : (
                    examples[currentIndex].title
                  )}
                </h3>
                <p className="text-gray-600 mb-6">
                  {examples[currentIndex].description}
                </p>
                <div className="flex space-x-3">
                  <button 
                    onClick={prevExample}
                    className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition"
                    aria-label="Previous example"
                  >
                    <ArrowLeft className="h-5 w-5 text-gray-600" />
                  </button>
                  <button 
                    onClick={nextExample}
                    className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition"
                    aria-label="Next example"
                  >
                    <ArrowRight className="h-5 w-5 text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl border border-gray-100">
              <div className="flex flex-col h-full">
                <blockquote className="text-gray-600 mb-6 flex-grow">
                  "{testimonial.content}"
                </blockquote>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-500 text-sm">{testimonial.business}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Examples;