import React, { useState } from 'react';
import { linkTo } from '../utils/router';
import { Icon } from '../components/Icon';
import { PageId, Language } from '../types';
import { CONTRAST_DOCUMENTATION_EN, CONTRAST_DOCUMENTATION_DE } from '../data/content';
import { aiHelpConfigured } from '../utils/helpChat';

interface AccessibilityPrivacyScreenProps {
  initialTab?: 'barrierefreiheit' | 'datenschutz';
  onNavigate: (page: PageId) => void;
  lang?: Language;
}

export const AccessibilityPrivacyScreen: React.FC<AccessibilityPrivacyScreenProps> = ({
  initialTab = 'barrierefreiheit',
  onNavigate,
  lang = 'en',
}) => {
  const [activeTab, setActiveTab] = useState<'barrierefreiheit' | 'datenschutz'>(initialTab);

  const isEn = lang === 'en';
  const contrastData = isEn ? CONTRAST_DOCUMENTATION_EN : CONTRAST_DOCUMENTATION_DE;

  return (
    <div className="flex-1 w-full bg-[#F7F8F5] dark:bg-slate-950 py-10 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Breadcrumb & Title */}
        <div>
          <nav className="flex items-center gap-2 text-sm text-[#202B36] dark:text-slate-400 mb-2" aria-label={isEn ? 'Breadcrumb' : 'Brotkrumen-Navigation'}>
            <a {...linkTo({ page: 'home' }, () => onNavigate('home'))} className="underline text-[#17324D] min-h-[44px] inline-flex items-center">
              {isEn ? 'Home' : 'Startseite'}
            </a>
            <span>/</span>
            <span className="font-bold text-[#17324D] dark:text-white">
              {activeTab === 'barrierefreiheit'
                ? (isEn ? 'Accessibility' : 'Barrierefreiheit')
                : (isEn ? 'Privacy and legal notice' : 'Datenschutz und Impressum')}
            </span>
          </nav>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#17324D] dark:text-white">
            {activeTab === 'barrierefreiheit' ? (isEn ? 'Accessibility' : 'Barrierefreiheit') : (isEn ? 'Privacy and legal notice' : 'Datenschutz und Impressum')}
          </h1>
          <p className="text-lg text-[#202B36] dark:text-slate-300 mt-2 max-w-2xl leading-relaxed">
            {isEn
              ? 'How we make the site easy to use for everyone, what happens with your data, and who is responsible.'
              : 'Wie wir die Seite für alle leicht nutzbar machen, was mit Ihren Daten geschieht, und wer verantwortlich ist.'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-[#E5E9ED] dark:border-slate-800 gap-4" role="tablist">
          <button
            onClick={() => { setActiveTab('barrierefreiheit'); onNavigate('barrierefreiheit'); }}
            className={`pb-3 px-2 min-h-[48px] inline-flex items-center gap-2 text-base font-bold transition-colors border-b-4 ${
              activeTab === 'barrierefreiheit'
                ? 'border-[#17324D] text-[#17324D] dark:text-white dark:border-white'
                : 'border-transparent text-[#202B36] dark:text-slate-400 hover:text-[#17324D]'
            }`}
            role="tab"
            aria-selected={activeTab === 'barrierefreiheit'}
          >
            <Icon name="accessibility" className="text-xl" />{isEn ? 'Accessibility' : 'Barrierefreiheit'}
          </button>
          <button
            onClick={() => { setActiveTab('datenschutz'); onNavigate('datenschutz'); }}
            className={`pb-3 px-2 min-h-[48px] inline-flex items-center gap-2 text-base font-bold transition-colors border-b-4 ${
              activeTab === 'datenschutz'
                ? 'border-[#17324D] text-[#17324D] dark:text-white dark:border-white'
                : 'border-transparent text-[#202B36] dark:text-slate-400 hover:text-[#17324D]'
            }`}
            role="tab"
            aria-selected={activeTab === 'datenschutz'}
          >
            <Icon name="lock" className="text-xl" />{isEn ? 'Privacy and legal notice' : 'Datenschutz und Impressum'}
          </button>
        </div>

        {/* TAB 1: ACCESSIBILITY & CONTRAST REPORT */}
        {activeTab === 'barrierefreiheit' && (
          <div className="space-y-8 animate-fade-in">
            {/* Overview */}
            <div className="bg-[#FFFFFF] dark:bg-slate-900 rounded-2xl p-6 sm:p-10 border-2 border-[#E5E9ED] dark:border-slate-800 shadow-sm space-y-4">
              <h2 className="text-2xl font-extrabold text-[#17324D] dark:text-white">
                {isEn ? 'Accessibility status: built for WCAG 2.2 AA' : 'Stand der Barrierefreiheit: gebaut für WCAG 2.2 AA'}
              </h2>
              <p className="text-[#202B36] dark:text-slate-300 leading-relaxed text-base">
                {isEn
                  ? 'This prototype is built to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. On 1 December 2026 we tested every type of page, the help window and other windows, and practice lessons for all messaging apps, email services, social networks and banks with the automated tool axe-core. In the light, dark and high-contrast colours, on a computer and at phone size, it found no violations. A full lesson was also completed with the keyboard only. Automated tools find only part of all barriers, and tests with screen readers and with older users are still to come, so we do not yet claim full conformance.'
                  : 'Dieser Prototyp ist gebaut, um die Web Content Accessibility Guidelines (WCAG) 2.2 auf Stufe AA zu erfüllen. Am 1. Dezember 2026 haben wir jede Art von Seite, das Hilfe-Fenster und weitere Fenster sowie Übungen für alle Nachrichten-Apps, E-Mail-Dienste, sozialen Netzwerke und Banken mit dem automatischen Werkzeug axe-core geprüft. In den hellen, dunklen und kontrastreichen Farben, am Computer und in Handygröße fand es keine Verstöße. Außerdem wurde eine ganze Lektion nur mit der Tastatur abgeschlossen. Automatische Werkzeuge finden nur einen Teil aller Barrieren, und Tests mit Screenreadern und mit älteren Menschen folgen noch. Daher behaupten wir noch keine volle Konformität.'}
              </p>
              <h3 className="text-lg font-bold text-[#17324D] dark:text-white pt-2">{isEn ? 'Known limitations' : 'Bekannte Einschränkungen'}</h3>
              <ul className="list-disc pl-6 space-y-2 text-[#202B36] dark:text-slate-300 text-base">
                <li>{isEn ? 'The picture quiz "Real photo or AI?" asks you to look for visual mistakes. Every picture has a description, and after each answer we explain what to look for, but the task itself needs you to see the pictures.' : 'Das Bilderquiz „Echtes Foto oder KI?“ verlangt, nach sichtbaren Fehlern zu suchen. Jedes Bild hat eine Beschreibung, und nach jeder Antwort erklären wir, worauf man achten kann, aber die Aufgabe selbst setzt voraus, dass Sie die Bilder sehen.'}</li>
                <li>{isEn ? 'Practice lessons for the computer show a whole computer screen. On a phone it is shown smaller, and you swipe sideways to see all of it.' : 'Übungen für den Computer zeigen einen ganzen Computer-Bildschirm. Am Handy wird er kleiner gezeigt, und Sie wischen seitlich, um alles zu sehen.'}</li>
                <li>{isEn ? 'The practice screens look like the real apps, including their small text. Where an app\'s own colour is too light to read, we use a slightly darker shade.' : 'Die Übungsbildschirme sehen aus wie die echten Apps, auch mit deren kleiner Schrift. Wo die Farbe einer App zu hell zum Lesen ist, nutzen wir einen etwas dunkleren Ton.'}</li>
                <li>{isEn ? 'Read aloud uses the voice built into your browser. Not every browser has a voice for every language.' : 'Das Vorlesen nutzt die Stimme Ihres Browsers. Nicht jeder Browser hat eine Stimme für jede Sprache.'}</li>
              </ul>
              <h3 className="text-lg font-bold text-[#17324D] dark:text-white pt-2">{isEn ? 'Found a barrier? Tell us' : 'Eine Barriere gefunden? Sagen Sie es uns'}</h3>
              <p className="text-[#202B36] dark:text-slate-300 text-base">
                {isEn ? 'If something is hard to use, please write to ' : 'Wenn etwas schwer zu bedienen ist, schreiben Sie bitte an '}
                <a href="mailto:digitalboomer.team@gmail.com" className="font-bold text-[#17324D] dark:text-white underline">digitalboomer.team@gmail.com</a>
                {isEn ? ', or use the form on the Help page. This statement was last updated on 1 December 2026.' : ' oder nutzen Sie das Formular auf der Hilfe-Seite. Diese Erklärung wurde zuletzt am 1. Dezember 2026 aktualisiert.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
                <div className="p-4 rounded-2xl bg-[#EAF2F8] dark:bg-slate-800 border border-[#E5E9ED] dark:border-slate-700">
                  <Icon name="keyboard" className="text-2xl text-[#176B68] block mb-1" />
                  <strong className="block text-sm text-[#17324D] dark:text-white">
                    {isEn ? 'Keyboard use' : 'Bedienung per Tastatur'}
                  </strong>
                  <span className="text-xs text-[#202B36] dark:text-slate-400">
                    {isEn ? 'A whole lesson works with the keyboard only, with a visible focus frame' : 'Eine ganze Lektion geht nur mit der Tastatur, mit sichtbarem Fokusrahmen'}
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#EAF2F8] dark:bg-slate-800 border border-[#E5E9ED] dark:border-slate-700">
                  <Icon name="format_size" className="text-2xl text-[#176B68] block mb-1" />
                  <strong className="block text-sm text-[#17324D] dark:text-white">
                    {isEn ? 'Text size in 3 steps' : 'Schriftgröße in 3 Stufen'}
                  </strong>
                  <span className="text-xs text-[#202B36] dark:text-slate-400">
                    {isEn ? 'Zoom up to 130% without clipping or breaking layout' : 'Vergrößerung bis zu 130% ohne Layout-Bruch'}
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#EAF2F8] dark:bg-slate-800 border border-[#E5E9ED] dark:border-slate-700">
                  <Icon name="palette" className="text-2xl text-[#176B68] block mb-1" />
                  <strong className="block text-sm text-[#17324D] dark:text-white">
                    {isEn ? 'Checked contrast' : 'Geprüfter Kontrast'}
                  </strong>
                  <span className="text-xs text-[#202B36] dark:text-slate-400">
                    {isEn ? 'Every page type tested in light, dark and high contrast' : 'Jede Art von Seite in hell, dunkel und kontrastreich geprüft'}
                  </span>
                </div>
                <div className="p-4 rounded-2xl bg-[#EAF2F8] dark:bg-slate-800 border border-[#E5E9ED] dark:border-slate-700">
                  <Icon name="volume_up" className="text-2xl text-[#176B68] block mb-1" />
                  <strong className="block text-sm text-[#17324D] dark:text-white">
                    {isEn ? 'Read aloud' : 'Vorlesen'}
                  </strong>
                  <span className="text-xs text-[#202B36] dark:text-slate-400">
                    {isEn ? 'Listen to every lesson step' : 'Jeden Lektionsschritt vorlesen lassen'}
                  </span>
                </div>
              </div>
            </div>

            {/* Contrast Documentation Table */}
            <div className="bg-[#FFFFFF] dark:bg-slate-900 rounded-2xl p-6 sm:p-10 border-2 border-[#E5E9ED] dark:border-slate-800 shadow-sm space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-[#17324D] dark:text-white">
                  {isEn ? 'Calculated colour contrasts' : 'Berechnete Farbkontraste'}
                </h3>
                <p className="text-sm text-[#202B36] dark:text-slate-400 mt-1">
                  {isEn
                    ? 'These values were calculated with the WCAG contrast formula. They confirm the colour choices, not the finished website.'
                    : 'Diese Werte wurden mit der WCAG-Kontrastformel berechnet. Sie bestätigen die Farbwahl, nicht die fertige Website.'}
                </p>
              </div>

              {/* Scrolls sideways on narrow screens; focusable so keyboard users can scroll it too (WCAG 2.1.1). */}
              <div className="overflow-x-auto rounded-lg focus-visible:outline-[3px] focus-visible:outline-[#17324D]" tabIndex={0} role="region" aria-label={isEn ? 'Colour contrast table' : 'Tabelle zum Farbkontrast'}>
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[#E5E9ED] dark:border-slate-800 bg-[#EAF2F8] dark:bg-slate-800">
                      <th className="py-3 px-4 font-bold text-[#17324D] dark:text-white">{isEn ? 'UI Element' : 'UI-Element'}</th>
                      <th className="py-3 px-4 font-bold text-[#17324D] dark:text-white">{isEn ? 'Foreground (Text)' : 'Vordergrund (Schrift)'}</th>
                      <th className="py-3 px-4 font-bold text-[#17324D] dark:text-white">{isEn ? 'Background' : 'Hintergrund'}</th>
                      <th className="py-3 px-4 font-bold text-[#17324D] dark:text-white">{isEn ? 'Calculated ratio' : 'Berechnetes Verhältnis'}</th>
                      <th className="py-3 px-4 font-bold text-[#17324D] dark:text-white">{isEn ? 'WCAG Status' : 'WCAG Status'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E9ED] dark:divide-slate-800">
                    {contrastData.map((item, index) => (
                      <tr key={index} className="hover:bg-[#EAF2F8]/30 dark:hover:bg-slate-800/50">
                        <td className="py-3 px-4 font-semibold text-[#17324D] dark:text-white">
                          {item.element}
                        </td>
                        <td className="py-3 px-4 text-[#202B36] dark:text-slate-300">
                          <span className="inline-block w-3.5 h-3.5 rounded-full mr-2 border border-[#E5E9ED] align-middle shadow-xs" style={{ backgroundColor: item.fgHex }}></span>
                          <span className="font-mono text-xs">{item.fgHex}</span> ({item.fgColor})
                        </td>
                        <td className="py-3 px-4 text-[#202B36] dark:text-slate-300">
                          <span className="inline-block w-3.5 h-3.5 rounded-full mr-2 border border-[#E5E9ED] align-middle shadow-xs" style={{ backgroundColor: item.bgHex }}></span>
                          <span className="font-mono text-xs">{item.bgHex}</span> ({item.bgColor})
                        </td>
                        <td className="py-3 px-4 font-bold text-[#17324D] dark:text-white">
                          {item.ratio}
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-block px-2.5 py-1 rounded-full bg-[#EAF2F8] dark:bg-slate-800 text-[#176B68] dark:text-teal-300 font-bold text-xs border border-[#176B68]">
                            {isEn ? (item.status.includes('AAA') ? 'Pass (AAA)' : 'Pass (AA)') : item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRIVACY & IMPRESSUM */}
        {activeTab === 'datenschutz' && (
          <div className="bg-[#FFFFFF] dark:bg-slate-900 rounded-2xl p-6 sm:p-10 border-2 border-[#E5E9ED] dark:border-slate-800 shadow-sm space-y-6 animate-fade-in text-[#202B36] dark:text-slate-200 leading-relaxed text-base">
            <div>
              <h2 className="text-2xl font-extrabold text-[#17324D] dark:text-white">
                {isEn ? 'Plain-Language Privacy Policy' : 'Datenschutzerklärung in einfacher Sprache'}
              </h2>
              <p className="text-sm text-[#202B36] dark:text-slate-400 mt-1">
                {isEn ? 'We respect your privacy. No tracking cookies, no selling of data.' : 'Wir respektieren Ihre Privatsphäre. Keine Tracking-Cookies, keine Weitergabe an Dritte.'}
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-[#17324D] dark:text-white">
                {isEn ? '1. What data is collected?' : '1. Welche Daten werden gespeichert?'}
              </h3>
              <p>
                {isEn
                  ? 'As a guest, your learning progress is stored only in your own browser and is not sent to a server. If you create an account (optional), we store your name, your email address, your password in encrypted form, and your progress, so that you can continue on any device. This data is stored with our provider Supabase on servers in the EU. You can ask us to delete your account at any time.'
                  : 'Als Gast wird Ihr Lernfortschritt nur in Ihrem eigenen Browser gespeichert und nicht an einen Server gesendet. Wenn Sie ein Konto erstellen (freiwillig), speichern wir Ihren Namen, Ihre E-Mail-Adresse, Ihr Passwort in verschlüsselter Form und Ihren Fortschritt, damit Sie auf jedem Gerät weitermachen können. Diese Daten liegen bei unserem Anbieter Supabase auf Servern in der EU. Sie können jederzeit verlangen, dass wir Ihr Konto löschen.'}
              </p>
              <p>
                {isEn
                  ? 'If you write to us with the form on the Help page, we receive your name, your email address, the topic and your message. We use them only to answer you. The message is stored with our provider Supabase on servers in the EU, and only our team can read it. A copy is sent to our team email address (Gmail) through our email provider Brevo, and we answer from there. We delete messages when they are answered and no longer needed.'
                  : 'Wenn Sie uns über das Formular auf der Hilfe-Seite schreiben, erhalten wir Ihren Namen, Ihre E-Mail-Adresse, das Thema und Ihre Nachricht. Wir nutzen sie nur, um Ihnen zu antworten. Die Nachricht wird bei unserem Anbieter Supabase auf Servern in der EU gespeichert, und nur unser Team kann sie lesen. Eine Kopie geht über unseren E-Mail-Anbieter Brevo an die E-Mail-Adresse unseres Teams (Gmail), und wir antworten von dort. Wir löschen Nachrichten, wenn sie beantwortet sind und nicht mehr gebraucht werden.'}
              </p>
              <p>
                {isEn
                  ? 'At the end of each lesson, you can tell us how easy the lesson was for you ("Easy", "Okay" or "Hard") and add a comment if you like. We store your answer, your comment, the lesson, the language of the website and, for practice lessons, whether you chose iPhone, Android or computer. The answer is not linked to you: we do not store your name, your account or your email address with it. The answers are stored with our provider Supabase on servers in the EU, and only our team can read them. We use them only to improve the lessons.'
                  : 'Am Ende jeder Lektion können Sie uns sagen, wie leicht die Lektion für Sie war („Leicht“, „Es ging“ oder „Schwer“), und auf Wunsch einen Kommentar schreiben. Wir speichern Ihre Antwort, Ihren Kommentar, die Lektion, die Sprache der Website und bei Übungen, ob Sie iPhone, Android oder Computer gewählt haben. Die Antwort wird nicht mit Ihnen verknüpft: Wir speichern weder Ihren Namen noch Ihr Konto noch Ihre E-Mail-Adresse dazu. Die Antworten liegen bei unserem Anbieter Supabase auf Servern in der EU, und nur unser Team kann sie lesen. Wir nutzen sie nur, um die Lektionen zu verbessern.'}
              </p>
              {aiHelpConfigured && <p>
                {isEn
                  ? 'If you type a question into the AI help assistant, your question, the earlier messages of this conversation and a list of matching lessons are sent through our server (Supabase, EU) to Google\'s Gemini service, which writes the answer. Google may process them outside the EU. We use Google\'s paid service, under which Google does not use your questions to improve its products; it keeps them for a limited time to prevent misuse. We do not store your questions or the answers. To keep a daily limit, we count questions per visitor with a code that is made from your internet address, cannot be turned back into it and changes every day; these counts are deleted after a week. Please do not type personal information into the assistant. The suggested questions get pre-written answers, and nothing is sent.'
                  : 'Wenn Sie dem KI-Hilfe-Assistenten eine Frage eintippen, werden Ihre Frage, die bisherigen Nachrichten dieses Gesprächs und eine Liste passender Lektionen über unseren Server (Supabase, EU) an den Dienst Gemini von Google gesendet, der die Antwort schreibt. Google verarbeitet sie möglicherweise außerhalb der EU. Wir nutzen den kostenpflichtigen Dienst von Google, bei dem Google Ihre Fragen nicht zur Verbesserung seiner Produkte nutzt; Google bewahrt sie eine begrenzte Zeit auf, um Missbrauch zu verhindern. Wir speichern Ihre Fragen und die Antworten nicht. Für ein Tageslimit zählen wir die Fragen pro Besucher mit einem Code, der aus Ihrer Internetadresse gebildet wird, nicht in sie zurückverwandelt werden kann und sich jeden Tag ändert; diese Zählungen werden nach einer Woche gelöscht. Bitte tippen Sie keine persönlichen Angaben in den Assistenten ein. Die vorgeschlagenen Fragen erhalten vorgefertigte Antworten, und es wird nichts gesendet.'}
              </p>}

              <h3 className="text-lg font-bold text-[#17324D] dark:text-white">
                {isEn ? '2. No advertising, no data sales' : '2. Keine Werbung, kein Verkauf Ihrer Daten'}
              </h3>
              <p>
                {isEn
                  ? 'Digital Boomer is an ad-free educational initiative. Your personal data is never shared with, sold to, or harvested by marketing partners or social networks.'
                  : 'Digital Boomer ist ein werbefreies Hochschulprojekt. Ihre Daten werden niemals an Werbepartner, soziale Netzwerke oder sonstige Firmen weitergegeben oder verkauft.'}
              </p>

              <h3 className="text-lg font-bold text-[#17324D] dark:text-white">
                {isEn ? '3. Project Responsibility & Legal Notice' : '3. Impressum & Projektverantwortung'}
              </h3>
              <div className="bg-[#EAF2F8] dark:bg-slate-800 p-5 rounded-2xl border border-[#E5E9ED] dark:border-slate-700 text-sm text-[#202B36] dark:text-slate-300">
                <p className="font-bold text-[#17324D] dark:text-white">Digital Boomer Academic Project</p>
                <p>{isEn ? 'Course: BIS5152 Human-Centered AI Interface Design' : 'Lehrveranstaltung: BIS5152 Human-Centered AI Interface Design'}</p>
                <p>{isEn ? 'Development: student project team' : 'Entwicklung: studentisches Projektteam'}</p>
                <p>{isEn ? 'This is a student prototype.' : 'Dies ist ein studentischer Prototyp.'}</p>
                <p>
                  {isEn ? 'Contact, also for questions about your data or to delete your account: ' : 'Kontakt, auch für Fragen zu Ihren Daten oder zum Löschen Ihres Kontos: '}
                  <a href="mailto:digitalboomer.team@gmail.com" className="font-bold text-[#17324D] dark:text-white underline">digitalboomer.team@gmail.com</a>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
