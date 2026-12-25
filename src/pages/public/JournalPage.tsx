import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Clock, Search } from 'lucide-react';
import { usePlatform } from '../../context/PlatformContext';

export const JournalDirectoryPage: React.FC = () => {
  const { articles } = usePlatform();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = ['All', 'Market Insights', 'Investment Guide', 'Community Spotlight', 'Buying Guide'];
  const filtered = articles.filter((a) => {
    if (category !== 'All' && a.category !== category) return false;
    if (query && !a.title.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="pt-28 pb-20 max-w-[1380px] mx-auto px-5 sm:px-8">
      <div className="pb-8 border-b border-[#DCD8CF] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#B59A72] font-semibold">
            Editorial & Research
          </span>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#242723] mt-1">
            Meridian Journal
          </h1>
          <p className="text-sm text-[#74796F] mt-2 max-w-xl">
            Market intelligence, community spotlights, and practical guides for international buyers.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#74796F] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg bg-[#FFFFFF] border border-[#DCD8CF] text-sm focus:outline-none focus:border-[#B59A72]"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer ${
              category === c
                ? 'bg-[#242723] text-[#F8F7F3]'
                : 'bg-[#FFFFFF] border border-[#DCD8CF] text-[#74796F]'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mt-8">
        {filtered.map((art) => (
          <Link
            key={art.id}
            to={`/journal/${art.slug}`}
            className="group bg-[#FFFFFF] border border-[#DCD8CF] rounded-xl overflow-hidden hover:border-[#B59A72] transition-colors flex flex-col"
          >
            <div className="aspect-[16/10] overflow-hidden bg-[#EAE5DC]">
              <img
                src={art.image}
                alt={art.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-[#B59A72] font-semibold">
                  {art.category}
                </div>
                <h3 className="text-lg font-semibold text-[#242723] mt-1.5 group-hover:text-[#B59A72]">
                  {art.title}
                </h3>
                <p className="text-xs text-[#74796F] mt-2 line-clamp-2">{art.excerpt}</p>
              </div>
              <div className="pt-3 border-t border-[#EAE5DC] flex items-center justify-between text-[11px] text-[#74796F]">
                <span>{art.date}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {art.readingTime}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { articles } = usePlatform();
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-2xl font-semibold">Article Not Found</h1>
        <Link to="/journal" className="text-sm text-[#B59A72] underline mt-2 inline-block">
          Back to Journal
        </Link>
      </div>
    );
  }

  return (
    <article className="pt-28 pb-20 max-w-3xl mx-auto px-5 sm:px-8">
      <Link
        to="/journal"
        className="inline-flex items-center gap-1.5 text-xs text-[#74796F] hover:text-[#242723] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Journal</span>
      </Link>

      <div className="text-[11px] uppercase tracking-[0.2em] text-[#B59A72] font-semibold">
        {article.category}
      </div>
      <h1 className="font-editorial text-3xl sm:text-5xl text-[#242723] mt-2 leading-tight">
        {article.title}
      </h1>
      <div className="flex items-center gap-4 text-xs text-[#74796F] mt-4 pb-6 border-b border-[#DCD8CF]">
        <span>By {article.author}</span>
        <span>·</span>
        <span>{article.date}</span>
        <span>·</span>
        <span>{article.readingTime}</span>
      </div>

      <img
        src={article.image}
        alt={article.title}
        className="w-full h-72 sm:h-96 object-cover rounded-2xl my-8 border border-[#DCD8CF]"
      />

      <div className="space-y-5 text-base text-[#242723]/90 leading-relaxed">
        <p className="font-medium text-lg text-[#242723]">{article.excerpt}</p>
        {article.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="mt-12 p-6 rounded-2xl bg-[#EAE5DC]/70 border border-[#DCD8CF] flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="font-semibold text-[#242723]">Explore Curated Opportunities</h3>
          <p className="text-xs text-[#74796F] mt-1">
            Speak with our advisory desk for tailored market data.
          </p>
        </div>
        <Link
          to="/contact"
          className="px-5 py-2.5 rounded-lg bg-[#242723] text-[#F8F7F3] text-xs font-medium shrink-0"
        >
          Contact Advisory
        </Link>
      </div>
    </article>
  );
};
