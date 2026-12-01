export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  useAbsoluteTitle?: boolean;
  openGraphType?: "website" | "article";
  robots?: {
    index: boolean;
    follow: boolean;
  };
}
