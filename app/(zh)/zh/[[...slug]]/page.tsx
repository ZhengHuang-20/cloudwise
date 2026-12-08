import { SitePage, siteMetadata, siteStaticParams } from '../../../../src/site/page';

type Props = { params: Promise<{ slug?: string[] }> };

// 双语站 chingeo.com 里的中文页面（/zh/ 前缀，域名不变）。仅中文站 yunduanzhijian.com 不提供这个前缀（siteStaticParams 返回空），
// 请求由 next.config.mjs 的 redirects 跳到根路径
export const generateStaticParams = () => siteStaticParams('zh', 'zh-prefix');

export async function generateMetadata({ params }: Props) {
  return siteMetadata('zh', (await params).slug, 'zh-prefix');
}

export default async function Page({ params }: Props) {
  return <SitePage lang="zh" slug={(await params).slug} place="zh-prefix" />;
}
