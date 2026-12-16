'use client';

import Link from 'next/link';
import ThemeToggle from './theme-toggle';
import SearchBox from './search-box';
import { useState, useEffect, useRef } from 'react';

export default function Navbar({ searchPosts = [] }) {
  const [navbarVisible, setNavbarVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastScrollYRef = useRef(0);
  const tickingRef = useRef(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!tickingRef.current) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          const prevScrollY = lastScrollYRef.current;

          if (currentScrollY > prevScrollY && currentScrollY > 100) {
            setNavbarVisible(false);
          } else if (currentScrollY < prevScrollY) {
            setNavbarVisible(true);
          }
          lastScrollYRef.current = currentScrollY;
          tickingRef.current = false;
        });
        tickingRef.current = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const menuRef = useRef(null);

  useEffect(() => {
    let timerId;
    if (isMenuOpen) {
      timerId = setTimeout(() => {
        searchRef.current?.querySelector('input')?.focus();
      }, 300);
    }
    return () => {
      clearTimeout(timerId);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((open) => !open);
  };

  const searchInputClass = `p-2 pl-10 md:pl-11 w-full border border-slate-300 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm bg-slate-50 text-slate-900 dark:bg-slate-800 dark:text-white transition-all`;

  return (
    <>
      <nav
        className={`sticky top-0 z-50 w-full transition-all duration-300 ease-in-out border-b backdrop-blur-md isolate ${navbarVisible ? 'translate-y-0' : '-translate-y-full'} bg-white/90 border-slate-200 shadow-slate-100/50 dark:bg-slate-900/80 dark:border-slate-800/80 dark:shadow-slate-950/20 shadow-sm`}
      >
        <div className="w-full max-w-[1340px] mx-auto px-4 md:px-6 py-3 flex items-center justify-between gap-2 relative z-10">
          <div className="flex items-center flex-none">
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isMenuOpen}
              className={`flex items-center justify-center cursor-pointer select-none touch-manipulation min-h-[44px] min-w-[44px] -ml-2 focus:outline-none p-2 rounded-lg transition-colors hover:bg-slate-100 active:bg-slate-200 dark:hover:bg-slate-800 dark:active:bg-slate-700 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white`}
            >
              <svg
                className="w-6 h-6 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </button>
          </div>

          <div className="flex-grow text-center flex justify-center min-w-0">
            <Link
              className="cursor-pointer select-none touch-manipulation !no-underline text-2xl font-bold tracking-wider font-display bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 dark:from-sky-400 dark:via-sky-300 dark:to-indigo-400 bg-clip-text text-transparent hover:opacity-90 transition-opacity"
              href="/"
            >
              <span>J</span>
              <i className="text-red-700">ota</i>
              <span>EDRA</span>
            </Link>
          </div>

          <div className="flex items-center flex-none">
            <ThemeToggle />
            <button
              type="button"
              onClick={toggleMenu}
              aria-label="Buscar"
              className={`flex items-center justify-center cursor-pointer select-none touch-manipulation min-h-[44px] min-w-[44px] -mr-2 focus:outline-none p-2 rounded-lg transition-colors hover:bg-slate-100 active:bg-slate-200 dark:hover:bg-slate-800 dark:active:bg-slate-700 text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white`}
            >
              <svg
                className="w-6 h-6 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-slate-950/40 dark:bg-slate-950/60 backdrop-blur-sm z-50 transition-opacity duration-300"
          onClick={toggleMenu}
          aria-hidden="true"
        />
      )}

      <div
        ref={menuRef}
        id="site-menu"
        className={`fixed top-0 left-0 w-[280px] sm:w-[350px] h-full bg-white border-r border-slate-200 dark:bg-slate-900 dark:border-slate-800 transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out z-[60] shadow-2xl flex flex-col`}
        inert={!isMenuOpen ? true : undefined}
      >
        <div className="flex flex-col h-full">
          <div className="p-4 md:p-6 flex items-center justify-between border-b border-slate-100 dark:border-slate-800">
            <Link
              className="cursor-pointer !no-underline text-xl font-bold font-display bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-sky-400 dark:to-indigo-400 bg-clip-text text-transparent"
              href="/"
              onClick={toggleMenu}
            >
              <span>J</span>
              <i className="text-red-700">ota</i>
              <span>EDRA</span>
            </Link>
            <div className="flex items-center space-x-2">
              <ThemeToggle />
              <button
                type="button"
                onClick={toggleMenu}
                aria-label="Cerrar menú"
                className={`p-1.5 rounded-lg transition-colors hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
            </div>
          </div>

          <div className="p-4 md:p-6" ref={searchRef}>
            <SearchBox
              posts={searchPosts}
              placeholder="Buscar..."
              inputClassName={searchInputClass}
              onNavigate={() => setIsMenuOpen(false)}
            />
          </div>

          <nav aria-label="Menú principal" className="px-4 md:px-6">
            <ul className="space-y-1">
              <li>
                <Link
                  href="/"
                  onClick={toggleMenu}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-sky-400 transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  href="/acerca-de"
                  onClick={toggleMenu}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-sky-400 transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Acerca de
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidad"
                  onClick={toggleMenu}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-sky-400 transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Política de Privacidad
                </Link>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col items-center justify-center flex-grow space-y-8 p-6">
            <div className="flex space-x-6">
              <Link
                className="cursor-pointer text-slate-400 hover:text-indigo-600 dark:hover:text-sky-400 transition-all duration-250 transform hover:scale-110"
                href="https://x.com/jotaedra"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
              >
                <svg
                  x="0px"
                  y="0px"
                  width="32"
                  height="32"
                  viewBox="0 0 30 30"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M26.37,26l-8.795-12.822l0.015,0.012L25.52,4h-2.65l-6.46,7.48L11.28,4H4.33l8.211,11.971L12.54,15.97L3.88,26h2.65 l7.182-8.322L19.42,26H26.37z M10.23,6l12.34,18h-2.1L8.12,6H10.23z"></path>
                </svg>
              </Link>
              <Link
                className="cursor-pointer text-slate-400 hover:text-indigo-600 dark:hover:text-sky-400 transition-all duration-250 transform hover:scale-110"
                href="https://facebook.com/jotaedra"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M12 2.04C6.5 2.04 2 6.54 2 12.04C2 17.04 5.66 21.21 10.55 21.96V14.2H7.89V11.2H10.55V8.92C10.55 6.24 12.16 4.74 14.67 4.74C15.86 4.74 16.89 4.93 17.21 5.07V7.6H15.6C14.37 7.6 14.13 8.35 14.13 9.2V11.2H17.13L16.66 14.2H14.13V21.96C19.02 21.21 22.68 17.04 22.68 12.04C22.68 6.54 18.18 2.04 12 2.04Z" />
                </svg>
              </Link>
              <Link
                className="cursor-pointer text-slate-400 hover:text-indigo-600 dark:hover:text-sky-400 transition-all duration-250 transform hover:scale-110"
                href="https://instagram.com/jotaedra"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path d="M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2C22 19.4 19.4 22 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8C2 4.6 4.6 2 7.8 2ZM12 15.8C14.1 15.8 15.8 14.1 15.8 12C15.8 9.9 14.1 8.2 12 8.2C9.9 8.2 8.2 9.9 8.2 12C8.2 14.1 9.9 15.8 12 15.8ZM16.5 8.2C17.1 8.2 17.6 7.7 17.6 7.1C17.6 6.5 17.1 6 16.5 6C15.9 6 15.4 6.5 15.4 7.1C15.4 7.7 15.9 8.2 16.5 8.2Z" />
                </svg>
              </Link>
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500">
              © {new Date().getFullYear()} JotaEDRA
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
