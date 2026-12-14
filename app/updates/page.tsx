import Link from "next/link";
import { Footer, Header } from "../components";
import { type UpdateItem, updates } from "./updatesData";

export const metadata = {
	title: "Updates | Mighty Orchid Services",
	description:
		"News and stories from Mighty Orchid Services — changes in the NDIS and aged care, places available in our homes, and what is happening across our community in the Pilbara and Perth.",
};

function formatDate(iso: string) {
	return new Date(`${iso}T00:00:00`).toLocaleDateString("en-AU", {
		day: "numeric",
		month: "long",
		year: "numeric",
	});
}

export default function UpdatesPage() {
	return (
		<>
			<Header />
			<main className="pt-36 pb-24 bg-white">
				<section className="container mx-auto px-4 max-w-6xl">
					<h1 className="text-4xl font-bold text-mto-blue mb-6">Updates</h1>
					<p className="text-lg text-coolGray-600 mb-12">
						What is changing in the NDIS and aged care, where we have places
						available, and what is happening across our community in the Pilbara
						and Perth.
					</p>

					{updates.length === 0 ? (
						<p className="text-coolGray-600">
							Nothing here just yet. Please check back soon.
						</p>
					) : (
						<div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
							{updates.map((item: UpdateItem) => (
								<article
									key={item.slug}
									className="rounded-lg border overflow-hidden shadow-sm flex flex-col"
								>
									<Link href={`/updates/${item.slug}`} className="block">
										{item.image && (
											<img
												src={item.image}
												alt={item.imageAlt ?? item.title}
												className="w-full h-44 object-cover"
												loading="lazy"
											/>
										)}
										<div className="p-4">
											<p className="text-xs font-semibold uppercase tracking-wide text-mto-orange mb-2">
												{item.category}
											</p>
											<h2 className="text-xl font-semibold text-mto-blue mb-2">
												{item.title}
											</h2>
											<p className="text-sm text-coolGray-500 mb-3">
												<time dateTime={item.date}>
													{formatDate(item.date)}
												</time>
											</p>
											<p className="text-coolGray-600 text-sm">
												{item.excerpt}
											</p>
										</div>
									</Link>
									<div className="mt-auto p-3 border-t bg-gray-50 text-right">
										<Link
											href={`/updates/${item.slug}`}
											className="text-mto-orange font-medium underline"
										>
											Read more
										</Link>
									</div>
								</article>
							))}
						</div>
					)}
				</section>
			</main>
			<Footer />
		</>
	);
}
