import NewsDetailPage from '@/page/NewsDetailPage';
import { POSTS } from '@/data/post';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Script from 'next/script';
import { getDictionary, Locale } from '@/lib/dictionary';
import { cookies } from 'next/headers';

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return POSTS.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = POSTS.find((p) => p.id === parseInt(resolvedParams.id, 10));

  if (!post) return {};

  const canonicalUrl = `https://www.wartiwanindustri.com/news/${post.id}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      url: canonicalUrl,
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images: [post.image],
    },
  };
}

export default async function Page({ params }: Props) {
  const resolvedParams = await params;
  const id = resolvedParams.id;
  const post = POSTS.find((p) => p.id === parseInt(id, 10));

  if (!post) notFound();

  const cookieStore = await cookies();
  const locale = (cookieStore.get('NEXT_LOCALE')?.value || 'id') as Locale;
  const dict = await getDictionary(locale);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      image: `https://www.wartiwanindustri.com${post.image}`,
      author: {
        '@type': 'Organization',
        name: 'PT. Wartiwan Industri Nusantara',
      },
      publisher: {
        '@type': 'Organization',
        name: 'PT. Wartiwan Industri Nusantara',
        logo: {
          '@type': 'ImageObject',
          url: 'https://www.wartiwanindustri.com/assets/logo/logo-wartiwan.png',
        },
      },
      mainEntityOfPage: `https://www.wartiwanindustri.com/news/${post.id}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Beranda',
          item: 'https://www.wartiwanindustri.com/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Berita',
          item: 'https://www.wartiwanindustri.com/news',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: `https://www.wartiwanindustri.com/news/${post.id}`,
        },
      ],
    },
  ];

  return (
    <>
      <Script
        id={`article-jsonld-${post.id}`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NewsDetailPage id={id} dict={dict} />
    </>
  );
}
