import { MetadataRoute } from 'next';
import { CATEGORIES } from '@/data/content';
import { POSTS } from '@/data/post';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.wartiwanindustri.com';
  const now = new Date();

  const productRoutes = CATEGORIES.map((cat) => ({
    url: `${baseUrl}/produk/${cat.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  const newsRoutes = POSTS.map((post) => ({
    url: `${baseUrl}/news/${post.id}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/news`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    ...productRoutes,
    ...newsRoutes,
  ];
}
