import React from 'react';
import Link from 'next/link';
import { getArticles, getFeaturedStories, getTrendingStories, getTags } from '../lib/wordpress/client';
import { HeroSection } from '../components/HeroSection';
import { CategoryStrip } from '../components/CategoryStrip';
import { LatestGridSection } from '../components/LatestGridSection';
import { AdSlot } from '../components/AdSlot';
import { Article } from '../lib/wordpress/types';

export const revalidate = 60; // 1-minute ISR

export default async function HomePage() {
  const [featuredStories, trendingStories, newsFeed, techFeed, travelFeed, latestFeed, popularTags] =
    await Promise.all([
      getFeaturedStories(4),
      getTrendingStories(6),
      getArticles({ categorySlug: 'news', perPage: 4 }),
      getArticles({ categorySlug: 'tech', perPage: 4 }),
      getArticles({ categorySlug: 'travel', perPage: 4 }),
      getArticles({ perPage: 12 }),
      getTags(12),
    ]);

  const leadStory = featuredStories[0] || latestFeed.articles[0];

  if (!leadStory) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
        <div className="py-20 text-center">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            WHAT&apos;S NEXT PH
          </span>
          <h1 className="mt-3 font-sans text-3xl sm:text-4xl font-black tracking-tight text-zinc-950 dark:text-zinc-50">
            New dispatches coming soon
          </h1>
          <p className="mt-3 mx-auto max-w-md text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Our editorial desk is preparing our latest stories covering Philippine technology, travel, news, and contemporary culture.
          </p>
        </div>
        <CategoryStrip />
      </div>
    );
  }

  // Set of IDs used in the hero carousel to prevent immediate duplication in hero sidebar
  const heroCarouselIds = new Set(featuredStories.map((s) => s.id));

  // Sidebar stories for hero: Pick up to 3 distinct stories
  const heroCandidates = [
    ...trendingStories.filter((a) => !heroCarouselIds.has(a.id)),
    ...latestFeed.articles.filter((a) => !heroCarouselIds.has(a.id)),
    ...trendingStories, // fallback if not enough candidates
  ];
  const seenHeroSidebarIds = new Set<string>();
  const heroSidebar: Article[] = [];
  for (const story of heroCandidates) {
    if (!seenHeroSidebarIds.has(story.id)) {
      seenHeroSidebarIds.add(story.id);
      heroSidebar.push(story);
      if (heroSidebar.length >= 3) break;
    }
  }

  // Spotlight story for lower 3-column section (distinct from hero carousel)
  const spotlightStory =
    newsFeed.articles.find((a) => !heroCarouselIds.has(a.id) && !seenHeroSidebarIds.has(a.id)) ||
    techFeed.articles.find((a) => !heroCarouselIds.has(a.id) && !seenHeroSidebarIds.has(a.id)) ||
    travelFeed.articles.find((a) => !heroCarouselIds.has(a.id) && !seenHeroSidebarIds.has(a.id)) ||
    latestFeed.articles.find((a) => !heroCarouselIds.has(a.id) && !seenHeroSidebarIds.has(a.id)) ||
    leadStory;

  // 5 latest stories for lower section (excluding spotlight story)
  const usedForSpotlight = new Set([spotlightStory.id]);
  const latestListStories = latestFeed.articles
    .filter((a) => !usedForSpotlight.has(a.id))
    .slice(0, 5);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16">
      {/* Top Leaderboard Ad Slot (disabled by default) */}
      <AdSlot placement="leaderboard" />

      {/* Main Hero Section: Dark Obsidian Carousel (8-col) + 3 Stacked Stories (4-col) */}
      <HeroSection
        leadStory={leadStory}
        featuredStories={featuredStories}
        sidebarStories={heroSidebar}
      />

      {/* 4-Card Photographic Category Navigation Strip */}
      <CategoryStrip />

      {/* Lower Section: LATEST List + Editor Spotlight */}
      <LatestGridSection
        latestStories={latestListStories.length > 0 ? latestListStories : latestFeed.articles.slice(0, 4)}
        spotlightStory={spotlightStory}
      />

      {/* In-feed Ad Slot (disabled by default) */}
      <AdSlot placement="in-feed" />

      {/* Popular Topics / Tags Strip */}
      {popularTags.length > 0 && (
        <section className="mt-14 rounded-xs border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 sm:p-8 text-center shadow-xs">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Explore Trending Topics
          </span>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {popularTags.map((tag) => (
              <Link
                key={tag.slug}
                href={`/tag/${tag.slug}`}
                className="rounded-full border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3.5 py-1 text-xs font-bold text-zinc-900 dark:text-zinc-100 transition-colors hover:border-zinc-950 dark:hover:border-zinc-300 hover:bg-zinc-950 dark:hover:bg-zinc-100 hover:text-white dark:hover:text-zinc-950"
              >
                #{tag.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
