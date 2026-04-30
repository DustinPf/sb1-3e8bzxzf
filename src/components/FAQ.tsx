import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-5">
      <button
        className="flex w-full justify-between items-center text-left focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h3 className="text-lg font-medium text-gray-900">{question}</h3>
        {isOpen ? 
          <ChevronUp className="h-5 w-5 text-emerald-600" /> : 
          <ChevronDown className="h-5 w-5 text-gray-500" />
        }
      </button>
      
      {isOpen && (
        <div className="mt-3 text-gray-600">
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "Wie funktioniert der Bestellprozess?",
      answer: "Ganz einfach: Kontaktieren Sie uns mit Ihren Wünschen und Anforderungen. Nach einem kurzen Beratungsgespräch (telefonisch oder per E-Mail) machen wir uns sofort an die Arbeit. Innerhalb von 24 Stunden präsentieren wir Ihnen einen ersten Entwurf. Nach Ihrer Feedback-Runde und Freigabe schalten wir die Website live."
    },
    {
      question: "Was kostet eine Website bei Ihnen?",
      answer: "Für eine Basis-Website mit bis zu 5 Seiten bieten wir aktuell einen Einführungspreis von 2.997€ (später 4.999€) an. Eine Mehrseiten-Website mit bis zu 8 Seiten kostet 4.997€ (später 7.799€). Individuelle Anforderungen wie Onlineshops oder umfangreiche Webauftritte kalkulieren wir gerne individuell. Kontaktieren Sie uns für ein unverbindliches Angebot."
    },
    {
      question: "Brauche ich eine eigene Domain und Hosting?",
      answer: "Nein, darum kümmern wir uns gerne für Sie. Auf Wunsch registrieren wir Ihre Wunschdomain und stellen das passende Hosting bereit. Diese Leistungen können entweder separat abgerechnet oder in ein monatliches Servicepaket integriert werden."
    },
    {
      question: "Können Sie meine Website auch aktualisieren?",
      answer: "Ja, wir bieten einen umfassenden Wartungs- und Aktualisierungsservice an. Für eine monatliche Servicegebühr kümmern wir uns um alle notwendigen Updates, Änderungen und Erweiterungen Ihrer Website. Die genauen Konditionen besprechen wir gerne in einem persönlichen Gespräch."
    },
    {
      question: "Sind Ihre Websites für Mobilgeräte optimiert?",
      answer: "Absolut. Alle unsere Websites sind vollständig responsive, d.h. sie passen sich automatisch an verschiedene Bildschirmgrößen an und bieten auf allen Geräten – von Smartphones über Tablets bis hin zu Desktop-PCs – ein optimales Nutzererlebnis."
    },
    {
      question: "Wie sind die Zahlungsmodalitäten?",
      answer: "Für Neukunden arbeiten wir mit einer Anzahlung von 50% bei Auftragserteilung. Die restlichen 50% werden nach Fertigstellung und vor der Live-Schaltung fällig. Stammkunden erhalten auf Wunsch andere Zahlungsbedingungen."
    }
  ];

  return (
    <section id="faq" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Häufig gestellte Fragen
          </h2>
          <p className="text-xl text-gray-600">
            Sie haben Fragen? Wir haben Antworten. Hier finden Sie die wichtigsten Informationen zu unserem Service.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem 
              key={index}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            Haben Sie weitere Fragen? Wir sind für Sie da!
          </p>
          <a 
            href="#contact" 
            className="text-emerald-600 hover:text-emerald-700 font-medium"
          >
            Kontaktieren Sie uns
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;