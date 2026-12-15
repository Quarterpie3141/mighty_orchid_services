"use client";
import { Footer, Header } from "../../../components";
import PhotoGrid from "../../components/PhotoGrid";

export default function Home() {
	const imageUrls = Array.from(
		{ length: 14 },
		(_, i) =>
			`https://cdn.mtos.com.au/images/respite-houses/26-lawson-street-south-hedland/IMG_${i + 1}.jpeg`,
	);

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
								26 Lawson Street, South Hedland
							</h1>
							<h1 className="text-xl">
								Welcome to 26 Lawson Street, our respite home in South Hedland.
								It's a comfortable, easy to move around home where participants
								can relax, take a break and feel at home.
								<br />
								<br />
								The home has ramps at the entry and between rooms, an accessible
								bathroom with grab rails and a step-free shower with a hand-held
								shower head, air conditioning and ceiling fans, a full kitchen
								and a shaded yard.
								<br />
								<br />
								Please explore the Photo Gallery below for a clearer
								understanding of the property's layout and features. This
								information is provided to help you assess whether 26 Lawson
								Street may meet your accessibility and accommodation
								requirements.
							</h1>
						</div>
						<div className="w-5/6 max-w-[50rem] md:min-w-[20rem] min-w-[10rem]">
							<img
								src="https://cdn.mtos.com.au/images/respite-houses/26-lawson-street-south-hedland/cover.jpeg"
								className=" max-h-[600px] w-auto rounded-3xl m-8"
								alt="Front entrance of 26 Lawson Street respite house, South Hedland"
							/>
						</div>
					</div>
				</div>

				<div className=" bg-mto-blue-100 w-11/12 m-auto h-auto rounded-[4rem]">
					<PhotoGrid images={imageUrls} />
				</div>
			</section>

			<Footer />
		</>
	);
}
