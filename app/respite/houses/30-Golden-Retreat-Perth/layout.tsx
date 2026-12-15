import type { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		absolute:
			"NDIS Respite House in Bullsbrook, Perth | Open for Applications | MTOS",
	},
	description:
		"Accessible NDIS respite and short term accommodation (STA) in Bullsbrook, Perth. Now open for applications. Registered NDIS provider. Refer today.",
	alternates: {
		canonical: "https://mtos.com.au/respite/houses/30-Golden-Retreat-Perth",
	},
	openGraph: {
		title: "NDIS Respite House in Bullsbrook, Perth: Open for Applications",
		description:
			"Accessible respite and STA home in Bullsbrook, Perth, from Mighty Orchid Services.",
		url: "https://mtos.com.au/respite/houses/30-Golden-Retreat-Perth",
		images: [
			"https://cdn.mtos.com.au/images/respite-houses/30-golden-retreat-perth/cover.jpeg",
		],
	},
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return <>{children}</>;
}
