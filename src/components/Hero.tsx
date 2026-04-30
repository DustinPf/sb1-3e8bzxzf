import React from 'react';
import { ArrowRight, Clock, Check } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <div className="pt-28 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-emerald-50 via-white to-emerald-50">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0 md:pr-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Ihre professionelle Website <span className="text-emerald-600">innerhalb von 24 Stunden</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Wir erstellen hochwertige, maßgeschneiderte Websites für kleine Unternehmen und Selbstständige – schnell, unkompliziert und zu einem fairen Preis.
            </p>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
              <a 
                href="#contact" 
                className="bg-emerald-600 text-white px-6 py-3 rounded-md hover:bg-emerald-700 transition flex items-center group"
              >
                Jetzt starten
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#process" className="text-emerald-600 hover:text-emerald-700 flex items-center transition-all">
                Wie es funktioniert <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </div>
            
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center">
                  <div className="bg-green-100 p-2 rounded-full mr-3">
                    <Check className="h-5 w-5 text-green-600" />
                  </div>
                  <span className="text-gray-700">Heute beauftragen</span>
                </div>
                <div className="flex items-center">
                  <div className="bg-emerald-100 p-2 rounded-full mr-3">
                    <Clock className="h-5 w-5 text-emerald-600" />
                  </div>
                  <span className="text-gray-700">Morgen online</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 italic">
                *Ich muss zugeben, dass es bei Erweiterungen, Revisionen oder anderen Hindernissen sich verzögern kann, aber die Qualität ist herausragend.
              </p>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <div className="relative">
              <div className="bg-white p-4 rounded-xl shadow-lg max-w-md mx-auto">
                <img 
                  src="https://images.pexels.com/photos/3987020/pexels-photo-3987020.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Professionelle Website auf verschiedenen Geräten" 
                  className="rounded-lg w-full h-auto"
                />
                
                <div className="absolute -bottom-4 right-24 bg-emerald-600 text-white px-4 py-2 rounded-lg shadow-md transform translate-y-0">
                  <span className="text-sm font-medium whitespace-nowrap">In nur 24h online</span>
                </div>
              </div>
              
              <div className="absolute -z-10 -bottom-6 -right-6 w-full h-full bg-emerald-200 rounded-xl"></div>
              <div className="absolute -z-20 -bottom-3 -left-3 w-full h-full bg-emerald-100 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;