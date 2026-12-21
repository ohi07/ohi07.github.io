import { posts, projects, repository } from "../../data";
import { Nav, Footer } from "../../ui";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
const entries = [
  ...projects.map((p) => ({
    ...p,
    kind: "projects",
    body: p.detail,
    link: repository(p.slug),
    action: "View source on GitHub",
    topic: p.stack.join(" · "),
  })),
  ...posts.map((p) => ({ ...p, kind: "writing", demo: "", intro: "" })),
];
export const dynamicParams = false;
export function generateStaticParams() {
  return entries.map(({ kind, slug }) => ({ kind, slug }));
}
type Props = { params: Promise<{ kind: string; slug: string }> };
async function entry({ params }: Props) {
  const { kind, slug } = await params;
  return entries.find((e) => e.kind === kind && e.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const item = await entry(props);
  const title = item.title + " — Abdur Rahman Ohi",
    description = item.intro || item.body[0];
  return {
    title,
    description,
    openGraph: { title, description, images: ["/social.png"] },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/social.png"],
    },
  };
}
export default async function Detail(props: Props) {
  const item = await entry(props);
  return (
    <div id="top">
      <Nav />
      <main className="wrap detail">
        <a className="textlink" href={"/#" + item.kind}>
          <ArrowLeft /> Back to {item.kind}
        </a>
        <div className="meta">{item.topic}</div>
        <h1>{item.title}</h1>
        {item.intro && (
          <>
            <p className="lead">{item.intro}</p>
            <img className="cover" src={"/" + item.slug + ".svg"} alt="" />
          </>
        )}
        {item.body.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <div className="actions">
          {item.demo && (
            <a className="btn primary" href={item.demo}>
              Open live demo <ArrowUpRight />
            </a>
          )}
          <a className="btn" href={item.link}>
            {item.action}
            <ArrowUpRight />
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
