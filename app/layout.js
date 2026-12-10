import '../styles/global.css';
import Navbar from './components/navbar';
import SubNavbar from './components/sub-navbar';
import Footer from './components/footer';
import { ThemeProvider } from './components/theme-provider';
import CookieConsent from './components/cookie-consent';
import { getAllTags, getSearchIndex } from '../lib/posts';
import {
  siteMetadata,
  jsonLdOrganization,
  jsonLdWebSite,
} from '../lib/seo';
import { Inter, Outfit } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-outfit',
});

export const metadata = siteMetadata({
  title: 'JotaEDRA',
  description:
    'JotaEDRA es un blog en español sobre tecnología, salud, vida sana, programación, inteligencia artificial y más.',
  path: '/',
  image: '/favicon.png',
  type: 'website',
});

/** Runs before paint so dark mode matches localStorage / system preference (no FOUC). */
const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('theme');
    var dark = t === 'dark' || (t !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (dark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  const tags = getAllTags();
  const searchIndex = getSearchIndex();

  return (
    <html
      lang="es"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${outfit.variable}`}
    >
      <head>
        {/* Ownership verification. The AdSense/GA scripts themselves are loaded
            by CookieConsent only after the visitor opts in. */}
        <meta name="google-adsense-account" content="ca-pub-9956672685720320" />

        {/* Site-wide structured data: Organization + WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdOrganization()).replace(
              /</g,
              '\\u003c'
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdWebSite()).replace(/</g, '\\u003c'),
          }}
        />
      </head>
      <body>
        {/* Skip to content for keyboard users */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-indigo-600 focus:text-white focus:rounded focus:outline-none"
        >
          Saltar al contenido
        </a>
        {/* Inline before interactive UI so dark class is set before first paint when possible */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>
          <Navbar searchPosts={searchIndex} />
          <SubNavbar tags={tags} />
          <main className="w-full max-w-[1340px] mx-auto px-4 md:px-6 py-6" id="main-content">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
        <CookieConsent />
      </body>
    </html>
  );
}
