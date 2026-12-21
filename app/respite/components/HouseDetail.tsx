"use client";
import { Footer, Header } from "../../components";
import { coverUrl, getHouse, photoUrls } from "../data/houses";
import PhotoGrid from "./PhotoGrid";

const FeatureList = ({ title, items }: { title: string; items: string[] }) =>
	items.length > 0 ? (
		<div className="mb-6">
			<h3 className="text-lg font-semibold text-mto-blue mb-3">{title}</h3>
			<ul className="flex flex-wrap gap-2">
				{items.map((item) => (
					<li
						key={item}
						className="bg-white border border-coolGray-200 rounded-full px-4 py-1.5 text-sm text-coolGray-700"
					>
						{item}
					</li>
				))}
			</ul>
		</div>
	) : null;

export default function HouseDetail({ slug }: { slug: string }) {
	const house = getHouse(slug);
	const photos = photoUrls(house);
	const hasFeatures =
		house.rooms.length +
			house.amenities.length +
			house.safety.length +
			house.accessibility.length >
		0;

	return (
		<>
			<Header />

			<section
				className="pt-[7rem]"
				style={{
					backgroundImage: 'url("https://i.imgur.com/vs6w1Nn.png")',
					backgroundPosition: "center",
					backgroundSize: "cover",
				}}
			>
				<div className="pt-24 content-between w-5/6 m-auto">
					<div className="flex m-auto w-fit md:flex-row flex-col">
						<div className="p-16 max-w-4xl">
							<h1 className="mb-4 text-3xl md:text-4xl leading-tight font-bold text-mto-blue">
								{house.title}
							</h1>
							{house.description.map((paragraph) => (
								<p key={paragraph} className="text-xl mb-6">
									{paragraph}
								</p>
							))}
							{photos.length > 0 ? (
								<p className="text-xl">
									Please explore the Photo Gallery below to see the layout and
									features of the home, and check whether it suits your
									accessibility and accommodation needs.
								</p>
							) : null}
							<a
								href="/referrals"
								className="inline-block mt-6 select-none shadow-md text-white uppercase font-bold text-sm px-6 py-3 bg-mto-blue hover:bg-mto-orange transition rounded-md"
							>
								Make a referral
							</a>
						</div>
						<div className="w-5/6 max-w-[50rem] md:min-w-[20rem] min-w-[10rem]">
							<img
								src={house.hero ?? coverUrl(house)}
								className=" max-h-[600px] w-auto rounded-3xl m-8"
								alt={house.heroAlt}
							/>
						</div>
					</div>
				</div>

				{hasFeatures ? (
					<div className="w-5/6 m-auto pb-12">
						<h2 className="text-2xl md:text-3xl font-bold text-mto-blue mb-6">
							Features and amenities
						</h2>
						<FeatureList title="Rooms" items={house.rooms} />
						<FeatureList title="In the home" items={house.amenities} />
						<FeatureList title="Safety" items={house.safety} />
						<FeatureList title="Accessibility" items={house.accessibility} />
					</div>
				) : null}

				{photos.length > 0 ? (
					<div className=" bg-mto-blue-100 w-11/12 m-auto h-auto rounded-[4rem]">
						<PhotoGrid images={photos} />
					</div>
				) : null}
			</section>

			<Footer />
		</>
	);
}
