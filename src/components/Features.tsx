import React from 'react';
import { Clock, ThumbsUp, Wrench, Headphones } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: <Clock className="h-8 w-8 text-emerald-600" />,
      title: "Extrem schnell",
      description: "Keine monatelangen Wartezeiten. Wir liefern Ihre professionelle Website innerhalb von nur 24 Stunden."
    },
    {
      icon: <ThumbsUp className="h-8 w-8 text-emerald-600" />,
      title: "Höchste Qualität",
      description: "Responsive Design, schnelle Ladezeiten und ein modernes Erscheinungsbild sind für uns Standard."
    },
    {
      icon: <Wrench className="h-8 w-8 text-emerald-600" />,
      title: "Maßgeschneidert",
      description: "Ihre Website wird individuell nach Ihren Anforderungen und in Ihrem Markendesign erstellt – keine 08/15-Lösungen."
    },
    {
      icon: <Headphones className="h-8 w-8 text-emerald-600" />,
      title: "Persönlicher Support",
      description: "Nach dem Launch stehen wir Ihnen mit Rat und Tat zur Seite. Fragen oder Änderungswünsche? Wir sind für Sie da."
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Warum Sie sich für WebseiteJetzt entscheiden sollten
          </h2>
          <p className="text-xl text-gray-600">
            Wir vereinen Geschwindigkeit mit Qualität und persönlichem Service – für maximalen Erfolg Ihres Online-Auftritts.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 transition-all duration-300 hover:shadow-md"
            >
              <div className="mb-5">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-emerald-600 text-white p-8 md:p-12 rounded-xl max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/3 mb-6 md:mb-0 md:pr-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Bereit für Ihren professionellen Online-Auftritt?</h3>
              <p className="text-emerald-100 mb-0">
                Starten Sie jetzt und präsentieren Sie Ihr Unternehmen schon morgen im besten Licht im Internet.
              </p>
            </div>
            <div className="md:w-1/3 flex justify-center md:justify-end">
              <a 
                href="#contact"
                className="bg-white text-emerald-600 px-6 py-3 rounded-md font-medium hover:bg-emerald-50 transition"
              >
                Jetzt unverbindlich anfragen
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;