import { Bodoni_Moda, JetBrains_Mono } from 'next/font/google';
import { Calm, Hairline } from '@/components/Motion';
import Header from '@/components/Header';
import './globals.css';

const serif = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], axes: ['opsz'], variable: '--font-bodoni', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jet', display: 'swap' });

export const viewport = { themeColor: '#FAF8F3' };
export const metadata = {
  metadataBase: new URL('https://theskindesk.com'),
  title: { default: 'The Skin Desk', template: '%s | The Skin Desk' },
  icons: { icon: '/img/favicon.png' },
};

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable}`}>
      <body>
        <noscript><style>{'.reveal,.flip,.item{opacity:1!important;transform:none!important}'}</style></noscript>
        <a className="skip" href="#main">Skip to content</a>
        <Calm><Hairline /><Header />{children}</Calm>
        <footer className="foot">
          <div className="wrap foot-grid">
            <p className="sig"><b>THE SKIN DESK</b><span>/your daily dose of skin intelligence.</span></p>
            <p className="fine">General information only, not medical advice. It does not replace a visit to a doctor or dermatologist. For severe swelling, trouble breathing or a fast-spreading rash with fever, go to the nearest hospital or call 112.</p>
            <p className="fine">© {new Date().getFullYear()} The Skin Desk · <a href="https://www.instagram.com/the_skin_desk/" target="_blank" rel="noopener">Instagram</a></p>
          </div>
        </footer>
        <script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "e4cf140cab724f7a858f41993636d4ea"}' />
      </body>
    </html>
  );
}
