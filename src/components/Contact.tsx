import React, { useState } from 'react';
import { Send, Phone, Mail, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  projectType: string;
}

const Contact: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: '',
    projectType: 'website'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);
    
    try {
      const { error } = await supabase
        .from('contact_requests')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            project_type: formData.projectType,
            message: formData.message
          }
        ]);

      if (error) throw error;

      // Trigger Google Ads conversion
      if (typeof gtag !== 'undefined') {
        gtag('event', 'conversion', {
          'send_to': 'AW-17061910669/CNikCOrX_cMaEI2x4Mc_',
          'value': 1.0,
          'currency': 'EUR',
          'transaction_id': ''
        });
      }

      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        projectType: 'website'
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitError('Ein Fehler ist aufgetreten. Bitte versuchen Sie es später erneut.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="container mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Starten Sie Ihr Projekt
          </h2>
          <p className="text-xl text-gray-600">
            Bereit für Ihre neue Website? Kontaktieren Sie uns jetzt für ein unverbindliches Gespräch.
          </p>
          <div className="mt-8 p-6 bg-emerald-50 rounded-lg">
            <h3 className="text-2xl font-bold text-emerald-800 mb-4">Einführungsangebot</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h4 className="text-xl font-bold text-gray-900">Basis-Website</h4>
                <p className="text-emerald-600 font-bold text-2xl mt-2">2.997 €</p>
                <p className="text-gray-500 line-through mt-1">statt 4.999 €</p>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <h4 className="text-xl font-bold text-gray-900">Mehrseiten-Website</h4>
                <p className="text-emerald-600 font-bold text-2xl mt-2">4.997 €</p>
                <p className="text-gray-500 line-through mt-1">statt 7.799 €</p>
              </div>
            </div>
            <p className="text-sm text-emerald-700 mt-4">* Nur für die ersten 10 Kunden</p>
            
            <div className="mt-8 bg-white rounded-lg shadow-sm border border-emerald-100">
              <div className="p-4 border-b border-emerald-100 bg-emerald-50">
                <h4 className="text-lg font-bold text-emerald-800">Unsere Garantien für Sie</h4>
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <Send className="h-5 w-5 text-emerald-600 shrink-0 mt-1" />
                  <div className="text-left">
                    <p className="text-gray-900 font-medium">Online innerhalb von 24 Stunden</p>
                    <p className="text-gray-500 text-sm mt-1">(Bei weiteren Extras und Revisionen kann sich dies etwas verzögern)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Send className="h-5 w-5 text-emerald-600 shrink-0 mt-1" />
                  <p className="text-gray-900 font-medium">Kostenlose Revisionen bis Sie zu 100% zufrieden sind</p>
                </div>
                <div className="flex items-start gap-3">
                  <Send className="h-5 w-5 text-emerald-600 shrink-0 mt-1" />
                  <p className="text-gray-900 font-medium">Geld-zurück-Garantie bei Nichterfüllung Ihrer Anforderungen</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid md:grid-cols-5 gap-8 max-w-5xl mx-auto">
          <div className="md:col-span-2 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Kontaktmöglichkeiten
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="bg-emerald-100 p-2 rounded-full mr-4">
                    <Phone className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Telefon</h4>
                    <p className="text-gray-600">+49 176 46187809</p>
                    <p className="text-sm text-gray-500 mt-1">Mo-So, 7:30-18:00 Uhr</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-emerald-100 p-2 rounded-full mr-4">
                    <Mail className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">E-Mail</h4>
                    <p className="text-gray-600">info@webseitejetzt.de</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-emerald-100 p-2 rounded-full mr-4">
                    <Calendar className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 mb-1">Beratungstermin</h4>
                    <a 
                      href="https://calendly.com/dustin-pfeiffer-python-group/beratung-webseitejetzt-clone"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 hover:text-emerald-700 transition"
                    >
                      Online-Termin buchen
                    </a>
                    <p className="text-sm text-gray-500 mt-1">15-minütiges Erstgespräch</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-3 bg-white rounded-xl shadow-sm border border-gray-100 p-8">
            {submitSuccess ? (
              <div className="text-center py-8">
                <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Send className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Vielen Dank für Ihre Anfrage!</h3>
                <p className="text-gray-600">Wir melden uns schnellstmöglich bei Ihnen.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                      Name / Firma*
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                      placeholder="Ihr Name oder Firmenname"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                      E-Mail-Adresse*
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                      placeholder="beispiel@email.de"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                      Telefonnummer
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                      placeholder="Für Rückfragen (optional)"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-1">
                      Projekt-Typ
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    >
                      <option value="website">Basis-Website (bis 5 Seiten) - 2.997 €</option>
                      <option value="business">Mehrseiten-Website (6-8 Seiten) - 4.997 €</option>
                      <option value="shop">Online-Shop</option>
                      <option value="landing">Landing Page</option>
                      <option value="other">Sonstiges</option>
                    </select>
                  </div>
                </div>
                
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Ihre Nachricht
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
                    placeholder="Beschreiben Sie kurz Ihr Projekt und Ihre Anforderungen..."
                  ></textarea>
                </div>

                {submitError && (
                  <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-md">
                    {submitError}
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    * Pflichtfelder
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`bg-emerald-600 text-white px-6 py-3 rounded-md hover:bg-emerald-700 transition flex items-center group ${
                      isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                    }`}
                  >
                    {isSubmitting ? 'Wird gesendet...' : 'Anfrage senden'}
                    <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;