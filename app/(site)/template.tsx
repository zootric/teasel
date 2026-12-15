import { PageEnter } from "@/components/motion/PageEnter";

/** Remounts on every route change, which restarts the soft entrance of the page content. */
export default function SiteTemplate({ children }: Readonly<{ children: React.ReactNode }>) {
  return <PageEnter>{children}</PageEnter>;
}
