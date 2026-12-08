import { RootLayout, rootMetadata, rootViewport } from '../../src/site/RootLayout';

// 中文页面的根布局：仅中文站 yunduanzhijian.com 的全部页面，以及双语站 chingeo.com 的 /zh/ 前缀与后台
export const metadata = rootMetadata('zh');
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="zh">{children}</RootLayout>;
}
