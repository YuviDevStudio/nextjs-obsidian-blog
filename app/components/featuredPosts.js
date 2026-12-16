'use client'

import Link from 'next/link';
import { useState, useCallback, useRef, useEffect } from 'react';
import ResponsiveImage from './responsive-image';

const FeaturedPosts = ({ allPosts = [] }) => {
    const featuredPosts = allPosts.slice(0, 3);
    const [currentIndex, setCurrentIndex] = useState(0);
    const count = featuredPosts.length;
    const carouselRef = useRef(null);
    // At lg+ all slides are visible in the grid, so none may be inert.
    const [isDesktop, setIsDesktop] = useState(false);
    useEffect(() => {
        const mq = window.matchMedia('(min-width: 1024px)');
        const update = () => setIsDesktop(mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    const handleScroll = useCallback(() => {
        const el = carouselRef.current;
        if (!el) return;
        const idx = Math.round(el.scrollLeft / el.clientWidth);
        setCurrentIndex((prev) =>
            prev === idx ? prev : Math.min(idx, count - 1)
        );
    }, [count]);

    const scrollTo = useCallback((index) => {
        const el = carouselRef.current;
        if (!el) return;
        el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
    }, []);

    if (count === 0) {
        return null;
    }

    return (
        <section className='my-6 relative'>
            {/*
              One list for every viewport: a snap carousel below lg, a
              3-column grid at lg and up. Rendering separate desktop/mobile
              copies made browsers download every featured image twice
              (display:none images still load), which dominated LCP.
            */}
            <div
                ref={carouselRef}
                onScroll={handleScroll}
                className='flex overflow-x-auto snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0'
            >
                {featuredPosts.map((post, i) => {
                    const displayTag = post.tags && post.tags.length > 0 ? post.tags[0] : null;
                    const capitalizedTag = displayTag ? displayTag.charAt(0).toUpperCase() + displayTag.slice(1) : '';

                    return (
                        <div
                            key={post.id}
                            className='w-full flex-shrink-0 snap-center px-4 md:px-0 lg:w-auto lg:px-0'
                            // Off-screen carousel slides must not be focusable.
                            inert={!isDesktop && i !== currentIndex ? true : undefined}
                        >
                            <div className='group relative h-[320px] rounded-2xl overflow-hidden shadow-md dark:shadow-slate-950/40 border border-slate-200/20 dark:border-slate-800/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl bg-slate-100 dark:bg-slate-900'>
                                <Link href={`/${post.id}`} className='relative block w-full h-full'>
                                    {post.featured_image ? (
                                    <ResponsiveImage
                                        src={post.featured_image}
                                        alt={post.title || ''}
                                        sizes="(max-width: 1023px) calc(100vw - 2rem), 33vw"
                                        priority={i === 0}
                                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 scale-100 group-hover:scale-105"
                                    />
                                    ) : (
                                        <div className="w-full h-full bg-gradient-to-br from-indigo-500/30 to-sky-500/30" />
                                    )}
                                    <div className='absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent z-10 transition-opacity group-hover:opacity-95' />
                                    <div className='absolute bottom-0 left-0 right-0 p-5 text-white z-20 flex flex-col justify-end h-full pointer-events-none'>
                                        {capitalizedTag && (
                                            <span className="inline-block self-start px-2 py-0.5 mb-2 rounded bg-indigo-600/90 text-[10px] font-bold uppercase tracking-wider text-indigo-50 dark:bg-sky-500/90 dark:text-sky-950">
                                                {capitalizedTag}
                                            </span>
                                        )}
                                        <h2 className='text-lg md:text-xl text-white font-bold font-display leading-snug group-hover:text-indigo-200 dark:group-hover:text-sky-300 transition-colors duration-250 line-clamp-3'>
                                            {post.title}
                                        </h2>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Dots overlay for carousel navigation (mobile only) */}
            {count > 1 && (
                <div className='absolute bottom-1 left-0 right-0 z-30 flex items-center justify-center lg:hidden'>
                    {featuredPosts.map((_, dotIndex) => (
                        <button
                            key={dotIndex}
                            type="button"
                            onClick={() => scrollTo(dotIndex)}
                            className='flex h-11 w-11 items-center justify-center'
                            aria-label={`Ir al destacado ${dotIndex + 1}`}
                            aria-current={dotIndex === currentIndex ? 'true' : undefined}
                        >
                            <span className={`rounded-full transition-all ${dotIndex === currentIndex ? 'bg-white w-3 h-1.5' : 'bg-white/50 w-1.5 h-1.5'}`} />
                        </button>
                    ))}
                </div>
            )}
        </section>
    )
}

export default FeaturedPosts
