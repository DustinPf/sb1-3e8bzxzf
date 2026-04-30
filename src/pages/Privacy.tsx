import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-32 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-8">
          <ArrowLeft className="h-5 w-5 mr-2" />
          Zurück zur Startseite
        </Link>
        
        <div className="bg-white rounded-xl shadow-sm p-8 max-w-4xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Datenschutzerklärung</h1>
          
          <div className="prose max-w-none space-y-8">
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">1. Allgemeine Hinweise</h2>
              <p>
                Der Schutz Ihrer persönlichen Daten ist mir ein besonderes Anliegen. Ich, Dustin Pfeiffer, behandle Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
              </p>
              <p>
                Diese Erklärung informiert Sie darüber, welche Daten ich auf dieser Website erhebe und zu welchem Zweck.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">2. Verantwortlicher</h2>
              <p>
                Verantwortlich für die Datenverarbeitung auf dieser Website:<br /><br />
                Dustin Pfeiffer<br />
                Karl-Jänecke-Straße 6<br />
                39218 Schönebeck (Elbe)<br />
                E-Mail: info@webseitejetzt.de
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">3. Hosting</h2>
              <p>
                Diese Website wird bei einem externen Dienstleister (Netlify) gehostet. Personenbezogene Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters verarbeitet.
              </p>
              <p>Dies umfasst:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>IP-Adressen</li>
                <li>Zeitstempel von Zugriffen</li>
                <li>ggf. Fehlermeldungen oder Server-Logs</li>
              </ul>
              <p className="mt-4">
                Der Einsatz des Hosters erfolgt zum Zweck der sicheren, schnellen und effizienten Bereitstellung meines Online-Angebots (Art. 6 Abs. 1 lit. f DSGVO).
              </p>
              <p>
                Ein entsprechender Vertrag zur Auftragsverarbeitung wurde mit dem Hoster geschlossen.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">4. Kontaktformular / Formular mit Datenspeicherung über Supabase</h2>
              <p>
                Wenn Sie mir über ein auf dieser Website bereitgestelltes Formular eine Nachricht senden oder Daten eingeben, werden die darin eingegebenen personenbezogenen Daten (z. B. Name, E-Mail-Adresse, Nachricht) an mich übermittelt und in einer Datenbank bei Supabase gespeichert.
              </p>
              <p className="mt-4">
                <strong>Verwendungszweck:</strong> Die Verarbeitung der in das Formular eingegebenen Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO (zur Durchführung vorvertraglicher Maßnahmen) bzw. Art. 6 Abs. 1 lit. a DSGVO (Einwilligung).
              </p>
              <p className="mt-4">
                <strong>Empfänger der Daten:</strong><br />
                Der Dienstleister Supabase Inc., 970 Toa Payoh North, Singapore 318992, bietet die technische Infrastruktur zur Speicherung Ihrer Formulardaten. Supabase ist ein US-amerikanisches Unternehmen mit europäischen Serverstandorten (sofern so konfiguriert).
              </p>
              <p className="mt-4">
                <strong>Auftragsverarbeitung:</strong><br />
                Es wurde ein Auftragsverarbeitungsvertrag (AVV) gemäß Art. 28 DSGVO mit Supabase geschlossen.
              </p>
              <p className="mt-4">
                <strong>Datenübertragung in Drittstaaten:</strong><br />
                Die Datenverarbeitung kann auch außerhalb der EU erfolgen. Supabase implementiert geeignete Garantien zur Sicherstellung eines angemessenen Datenschutzniveaus gemäß Art. 46 DSGVO.
              </p>
              <p className="mt-4">
                <strong>Speicherdauer:</strong><br />
                Die von Ihnen im Formular eingegebenen Daten verbleiben bei mir, bis der Zweck für die Datenspeicherung entfällt oder Sie Ihre Einwilligung widerrufen.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">5. Ihre Rechte</h2>
              <p>Sie haben das Recht:</p>
              <ul className="list-disc pl-6 mt-2">
                <li>auf Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO),</li>
                <li>auf Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
                <li>auf Löschung Ihrer Daten (Art. 17 DSGVO),</li>
                <li>auf Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
                <li>auf Datenübertragbarkeit (Art. 20 DSGVO),</li>
                <li>auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO).</li>
              </ul>
              <p className="mt-4">
                Zudem haben Sie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">6. SSL- bzw. TLS-Verschlüsselung</h2>
              <p>
                Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung. Eine verschlüsselte Verbindung erkennen Sie an der Adresszeile Ihres Browsers („https://").
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">7. Änderungen dieser Datenschutzerklärung</h2>
              <p>
                Ich behalte mir vor, diese Datenschutzerklärung gelegentlich anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;