import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';

export async function GET(context) {
  const articles = await getCollection('wiki');
  return rss({
    title: 'AirportLab｜机场推荐博客',
    description: '2026–2027 机场推荐知识科普、网络线路原理、套餐计费、协议客户端与 12 家品牌资料档案。',
    site: context.site,
    items: articles.map((entry) => ({
      title: entry.data.h1,
      pubDate: new Date(`${entry.data.updatedAt}T00:00:00+08:00`),
      description: entry.data.description,
      link: `/${entry.id.replace(/\.md$/, '')}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
