import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "../../components";
import { type ContentBlock, updates } from "../updatesData";

export function generateStaticParams() {
	return updates.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const item = updates.find((u) => u.slug === slug);
	if (!item) return {};
	return {
		title: { absolute: item.seoTitle ?? `${item.title} | Mighty Orchid Services` },
		description: item.seoDescription ?? item.excerpt,
	};
}

function formatDate(iso: string) {
	return new Date(`${iso}T00:00:00`).toLocaleDateString("en-AU", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
}

function Block({ block }: { block: ContentBlock }) {
	switch (block.type) {
		case "paragraph":
			return <p className="text-coolGray-700 text-lg leading-relaxed mb-6">{block.text}</p>;
		case "heading":
			return <h2 className="text-2xl font-semibold text-mto-blue mt-10 mb-4">{block.text}</h2>;
		case "quote":
			return (
				<blockquote className="border-l-4 border-mto-orange pl-5 my-8">
					<p className="text-xl italic text-mto-blue mb-2">{block.text}</p>
					{block.attribution && (
						<footer className="text-sm text-coolGray-500">{block.attribution}</footer>
					)}
				</blockquote>
			);
		case "link":
			return (
				<p className="mb-6">
					<a href={block.href} className="text-mto-orange font-medium underline">
						{block.text}
					</a>
				</p>
			);
		case "image":
			return (
				<figure className="my-8">
					<img src={block.src} alt={block.alt ?? ""} className="w-full rounded-lg" loading="lazy" />
					{block.caption && (
						<figcaption className="text-sm text-coolGray-500 mt-2">{block.caption}</figcaption>
					)}
				</figure>
			);
		case "video":
			return (
				<figure className="my-8">
					<video controls poster={block.poster} className="w-full rounded-lg">
						<source src={block.src} />
						{block.captions && <track kind="captions" src={block.captions} srcLang="en" default />}
					</video>
					{block.caption && (
						<figcaption className="text-sm text-coolGray-500 mt-2">{block.caption}</figcaption>
					)}
				</figure>
			);
		default:
			return null;
	}
}

export default async function UpdatePostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const item = updates.find((u) => u.slug === slug);
	if (!item) notFound();

	return (
		<>
			<Header />
			<main className="pt-36 pb-24 bg-white">
				<article className="container mx-auto px-4 max-w-3xl">
					<Link href="/updates" className="text-mto-orange font-medium underline">
						← All updates
					</Link>
					<p className="text-xs font-semibold uppercase tracking-wide text-mto-orange mt-6 mb-2">
						{item.category}
					</p>
					<h1 className="text-4xl font-bold text-mto-blue mb-3">{item.title}</h1>
					<p className="text-sm text-coolGray-500 mb-8">
						<time dateTime={item.date}>{formatDate(item.date)}</time>
					</p>
					{item.image && (
						<img
							src={item.image}
							alt={item.imageAlt ?? item.title}
							className="w-full rounded-lg mb-10"
						/>
					)}
					{item.contentBlocks?.map((block, i) => (
						<Block key={i} block={block} />
					))}
					{item.relatedEvent && (
						<p className="mt-10 border-t pt-6">
							Related event:{" "}
							<Link
								href={`/events/${item.relatedEvent.slug}`}
								className="text-mto-orange font-medium underline"
							>
								{item.relatedEvent.label}
							</Link>
						</p>
					)}
				</article>
			</main>
			<Footer />
		</>
	);
}
