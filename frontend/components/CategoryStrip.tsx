import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Newspaper, Laptop, Sparkles, Plane, ArrowRight } from 'lucide-react';

const CATEGORIES = [
  {
    name: 'NEWS',
    slug: 'news',
    icon: Newspaper,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    alt: 'Metropolitan skyscrapers and news media towers',
  },
  {
    name: 'TECH',
    slug: 'tech',
    icon: Laptop,
    image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
    alt: 'Laptop and workspace keyboard',
  },
  {
    name: 'LIFESTYLE',
    slug: 'lifestyle',
    icon: Sparkles,
    image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?auto=format&fit=crop&w=800&q=80',
    alt: 'Contemporary lifestyle and culture',
  },
  {
    name: 'TRAVEL',
    slug: 'travel',
    icon: Plane,
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    alt: 'Airplane wing over sunlit clouds',
  },
];

export const CategoryStrip: React.FC = () => {
  return (
    <section className="py-4 sm:py-5" aria-label="Category Navigation">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4">
        {CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link
              key={cat.name}
              href={`/${cat.slug}`}
              className="group relative flex h-22 sm:h-24 md:h-26 items-end overflow-hidden rounded-md border border-zinc-200/80 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md hover:border-zinc-400 dark:hover:border-zinc-600"
            >
              {/* Unfiltered Full-Bleed Background Photo */}
              <Image
                src={cat.image}
                alt={cat.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
              />

              {/* Full-Width Frosted Glass Footer Bar (Zero Dark Filter Over Photo) */}
              <div className="relative z-10 flex w-full items-center justify-between gap-2 bg-white/80 dark:bg-zinc-950/75 backdrop-blur-md border-t border-white/50 dark:border-white/10 px-3 py-1.5 sm:px-3.5 sm:py-2 text-zinc-950 dark:text-white transition-colors group-hover:bg-white/95 dark:group-hover:bg-zinc-950/90">
                <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
                  <Icon className="h-3.5 w-3.5 shrink-0 stroke-[2]" />
                  <span className="truncate font-sans text-[11px] sm:text-xs font-black tracking-widest uppercase">
                    {cat.name}
                  </span>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-70 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};
