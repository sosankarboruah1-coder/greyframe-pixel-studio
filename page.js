import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const video = await getVideo(slug);
  return { title: video ? `${video.title} | GREYFRAME PIXEL STUDIO` : "Watch | GREYFRAME PIXEL STUDIO",
    description: video?.description || "Watch GREYFRAME PIXEL STUDIO originals." };
}
async function getVideo(slug) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  const supabase = createClient(url, key);
  const { data } = await supabase.from("videos").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return data;
}
export default async function WatchPage({ params }) {
  const { slug } = await params;
  const video = await getVideo(slug);
  if (!video) notFound();
  return <main className="watch-page">
    <nav className="nav"><Link className="brand" href="/">GREYFRAME<span> PIXEL STUDIO</span></Link><Link className="nav-link" href="/">← HOME</Link></nav>
    <section className="watch-content">
      <div className="eyebrow">{video.category || "GREYFRAME ORIGINAL"}</div>
      <h1>{video.title}</h1>
      {video.video_url ? <video className="player" controls playsInline poster={video.thumbnail_url || undefined} src={video.video_url}>Your browser does not support video playback.</video> : <div className="empty">Video file not available yet.</div>}
      <p className="description">{video.description}</p>
    </section>
  </main>;
}