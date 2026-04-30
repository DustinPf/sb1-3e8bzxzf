import React from 'react';
import { MessageSquare, Code, Rocket } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      icon: <MessageSquare className="h-10 w-10 text-emerald-600" />,
      title: "Kurze Beratung",
      description: "Telefonisch oder per E-Mail erfassen wir Ihre Wünsche und Anforderungen an Ihre neue Website.",
      time: "15 Min.",
      color: "emerald"
    },
    {
      icon: <Code className="h-10 w-10 text-emerald-600" />,
      title: "Express-Entwicklung",
      description: "Wir erstellen Ihre maßgeschneiderte Website nach Ihren Anforderungen und in Ihrem Stil.",
      time: "24 Std.",
      color: "emerald"
    },
    {
      icon: <Rocket className="h-10 w-10 text-emerald-600" />,
      title: "Live-Schaltung",
      description: "Nach Ihrer Freigabe geht Ihre neue Website online – mit professioneller Domain und Hosting.",
      time: "Sofort",
      color: "emerald"
    }
  ];

  return (
    <section id="process" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            In nur drei Schritten zu Ihrer neuen Website
          </h2>
          <p className="text-xl text-gray-600">
            Unser unkomplizierter Prozess sorgt dafür, dass Sie schnell online sind – ohne unnötige Verzögerungen.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-md border border-gray-100 transition-transform duration-300 hover:-translate-y-2"
            >
              <div className={`bg-${step.color}-100 w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                {step.icon}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
              <p className="text-gray-600 mb-4">{step.description}</p>
              
              <div className={`inline-block bg-${step.color}-50 px-3 py-1 rounded-full`}>
                <span className={`text-${step.color}-700 text-sm font-medium`}>Dauer: {step.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;