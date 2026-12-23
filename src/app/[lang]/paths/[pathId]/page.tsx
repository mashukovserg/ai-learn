import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';
import PathRoute from '@/components/learning/PathRoute';
import { PATHS_METADATA } from '@/data/rooms';
import { getDictionary } from '@/dictionaries/get-dictionary';
import { toLang } from '@/types/lang';

/**
 * Single dynamic page for every learning path. Replaced four copy-pasted
 * per-path pages (beginner / ideas-history / agentic-systems / agent-coding)
 * that differed only in the path id and the intro paragraph — the intro now
 * lives in PATHS_METADATA (`intro`, falling back to `description`).
 *
 * Locked paths and unknown ids 404, which preserves the old behaviour where
 * locked paths simply had no page.
 */
export function generateStaticParams() {
  return PATHS_METADATA.filter(p => p.unlocked).map(p => ({ pathId: p.id }));
}

export default async function PathPage(props: {
  params: Promise<{ lang: string; pathId: string }>;
}) {
  const { lang: rawLang, pathId } = await props.params;
  const lang = toLang(rawLang);

  const pathMeta = PATHS_METADATA.find(p => p.id === pathId);
  if (!pathMeta || !pathMeta.unlocked) {
    notFound();
  }

  const dict = await getDictionary(lang);

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href={`/${lang}/paths`}
        className="flex items-center gap-1.5 text-neutral-500 hover:text-neutral-300 transition-colors mb-8 text-sm"
      >
        <ChevronLeft size={16} />
        {lang === 'ru' ? 'Назад ко всем путям' : 'Back to All Paths'}
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-semibold mb-3 text-neutral-200">{pathMeta.title[lang]}</h1>
        <p className="text-neutral-500 text-sm max-w-2xl leading-relaxed">
          {(pathMeta.intro ?? pathMeta.description)[lang]}
        </p>
      </div>

      <PathRoute pathId={pathId} lang={lang} labels={dict.learning} />
    </div>
  );
}
