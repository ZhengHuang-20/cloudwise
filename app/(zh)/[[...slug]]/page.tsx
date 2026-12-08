import { SitePage, siteMetadata, siteStaticParams } from '../../../src/site/page';

type Props = { params: Promise<{ slug?: string[] }> };

// 仅中文站 yunduanzhijian.com：全部中文页面在根路径；双语站 chingeo.com：这里只有后台（登录、客户后台），中文内容页在 /zh/ 前缀下
export const generateStaticParams = () => siteStaticParams('zh');

export async function generateMetadata({ params }: Props) {
  return siteMetadata('zh', (await params).slug);
}

export default async function Page({ params }: Props) {
  return <SitePage lang="zh" slug={(await params).slug} />;
}
