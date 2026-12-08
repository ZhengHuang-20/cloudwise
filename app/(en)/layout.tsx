import { RootLayout, rootMetadata, rootViewport } from '../../src/site/RootLayout';

// 英文页面的根布局（物理路径 /en/*，在双语站 chingeo.com 里经 rewrites 对外显示为根路径）
export const metadata = rootMetadata('en');
export const viewport = rootViewport;

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootLayout lang="en">{children}</RootLayout>;
}
