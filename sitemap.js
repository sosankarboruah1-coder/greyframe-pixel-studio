import { createClient } from "@supabase/supabase-js";
export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const urls = [{ url: base, lastModified: new Date() }];
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (url && key) {
    const supabase = createClient(url, key);
    const { data } = await supabase.from("videos").select("slug,updated_at").eq("published", true);
    for (const v of data || []) urls.push({ url: `${base}/watch/${v.slug}`, lastModified: v.updated_at ? new Date(v.updated_at) : new Date() });
  }
  return urls;
}