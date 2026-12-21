const CDN = "https://cdn.mtos.com.au/images/respite-houses";

export interface House {
	slug: string;
	cdnFolder: string;
	name: string;
	address: string;
	title: string;
	description: string[];
	photoCount: number;
	hero?: string;
	heroAlt: string;
	badge?: string;
	rooms: string[];
	amenities: string[];
	safety: string[];
	accessibility: string[];
}

const SAFETY = ["Smoke alarms", "Fire extinguisher", "First aid kit"];

export const houses: House[] = [
	{
		slug: "10-Grant-Street-Bulgarra",
		cdnFolder: "10-grant-street-bulgarra",
		name: "Grant Street Bulgarra",
		address: "10 Grant Street Bulgarra",
		title: "10 Grant Street, Bulgarra",
		description: [
			"Welcome to 10 Grant Street, our respite home in Bulgarra, Karratha. It's a spacious, homely place where participants can relax, take a break and enjoy their own space.",
			"The home has three bedrooms, two bathrooms, an open living and dining area, a full kitchen and a large backyard. Air conditioning runs throughout, with ceiling fans to keep things cool in the Pilbara heat.",
		],
		photoCount: 11,
		heroAlt: "Front of the respite house at 10 Grant Street, Bulgarra",
		rooms: ["3 bedrooms", "2 bathrooms", "Living area", "Kitchen", "Laundry"],
		amenities: [
			"Built-in wardrobes",
			"Fridge",
			"Oven and cooktop",
			"Microwave",
			"Air conditioning (5 units)",
			"Wi-Fi",
			"TV",
			"Backyard",
			"Parking",
		],
		safety: SAFETY,
		accessibility: [],
	},
	{
		slug: "7a-Jennifer-Court-Pegscreek",
		cdnFolder: "7a-jennifer-court-pegscreek",
		name: "Jennifer Court Pegs Creek",
		address: "7A Jennifer Court Pegs Creek",
		title: "7A Jennifer Court, Pegs Creek",
		description: [
			"Welcome to 7A Jennifer Court, our respite home in Pegs Creek, Karratha. Set in a quiet street, it's a roomy home with plenty of space for participants to relax and feel at home.",
			"The home has four bedrooms, two bathrooms, a large open living and dining area, a full kitchen and a covered back deck. There's air conditioning throughout and a fenced front yard.",
		],
		photoCount: 12,
		heroAlt: "Front of the respite house at 7A Jennifer Court, Pegs Creek",
		rooms: ["4 bedrooms", "2 bathrooms", "Living area", "Kitchen", "Laundry"],
		amenities: [
			"Fridge",
			"Oven and cooktop",
			"Microwave",
			"Air conditioning (6 units)",
			"Wi-Fi",
			"TV",
			"Backyard with covered deck",
			"Parking",
		],
		safety: SAFETY,
		accessibility: [],
	},
	{
		slug: "39E-Delambre-Drive-Nickol",
		cdnFolder: "39E-delambre-drive-nickol",
		name: "Delambre Mews Nickol",
		address: "39E Delambre Drive Nickol",
		title: "Delambre Mews, 39E Delambre Drive, Nickol",
		description: [
			"Welcome to Delambre Mews at 39E Delambre Drive, our respite home in Nickol, Karratha. It's built for comfort and easy movement, so participants can stay safe and as independent as possible.",
			"The home has ramps, wider doorways, an accessible bathroom and an electric bed, along with three bedrooms, a full kitchen, air conditioning and a backyard.",
		],
		photoCount: 9,
		heroAlt:
			"Front entrance with ramp at Delambre Mews, 39E Delambre Drive, Nickol",
		rooms: ["3 bedrooms", "2 bathrooms", "Living area", "Kitchen", "Laundry"],
		amenities: [
			"Built-in wardrobes",
			"Fridge",
			"Oven and cooktop",
			"Microwave",
			"Air conditioning (4 units)",
			"Wi-Fi",
			"TV",
			"Backyard",
			"Parking",
		],
		safety: SAFETY,
		accessibility: [
			"Accessible bathroom",
			"Ramps",
			"Wider doorways",
			"Electric bed",
		],
	},
	{
		slug: "20A-Crockett-Way-Millars-Well",
		cdnFolder: "20a-crockett-way-millars-well",
		name: "Crockett Way Millars Well",
		address: "20A Crockett Way Millars Well",
		title: "20A Crockett Way, Millars Well",
		description: [
			"Welcome to 20A Crockett Way, our respite home in Millars Well, Karratha. It's a cosy, easy to manage home where participants can unwind and settle in quickly.",
			"The home has three bedrooms, a bathroom and separate toilet, an open living and dining area, a full kitchen and a covered patio. Air conditioning keeps every room comfortable.",
		],
		photoCount: 11,
		heroAlt: "Front of the respite house at 20A Crockett Way, Millars Well",
		rooms: [
			"3 bedrooms",
			"1 bathroom",
			"Separate toilet",
			"Living area",
			"Kitchen",
			"Laundry",
		],
		amenities: [
			"Built-in wardrobes",
			"Fridge",
			"Oven and cooktop",
			"Microwave",
			"Air conditioning (4 units)",
			"Wi-Fi",
			"TV",
			"Backyard",
			"Parking",
		],
		safety: SAFETY,
		accessibility: [],
	},
	{
		slug: "26-Lawson-Street-South-Hedland",
		cdnFolder: "26-lawson-street-south-hedland",
		name: "Lawson Street South Hedland",
		address: "26 Lawson Street South Hedland",
		title: "26 Lawson Street, South Hedland",
		description: [
			"Welcome to 26 Lawson Street, our respite home in South Hedland. It's a comfortable, easy to move around home where participants can relax, take a break and feel at home.",
			"The home has ramps, wider doorways and an accessible bathroom and toilet, along with three bedrooms, a full kitchen, air conditioning and a shaded yard.",
		],
		photoCount: 14,
		heroAlt: "Front entrance with ramp at 26 Lawson Street, South Hedland",
		rooms: ["3 bedrooms", "2 bathrooms", "Living area", "Kitchen", "Laundry"],
		amenities: [
			"Built-in wardrobes",
			"Fridge",
			"Oven and cooktop",
			"Microwave",
			"Air conditioning (4 units)",
			"Wi-Fi",
			"TV",
			"Backyard",
			"Parking",
		],
		safety: SAFETY,
		accessibility: [
			"Accessible bathroom",
			"Accessible toilet",
			"Ramps",
			"Wider doorways",
		],
	},
	{
		slug: "6-Greenfields-Street-Boodarie",
		cdnFolder: "6-greenfields-street-boodarie",
		name: "Greenfields Street Boodarie",
		address: "6 Greenfields Street Boodarie",
		title: "6 Greenfields Street, Boodarie",
		description: [
			"Welcome to 6 Greenfields Street, our respite home in Boodarie, South Hedland. It's our largest home, with plenty of room for participants to relax, socialise or enjoy some quiet time.",
			"The home has five bedrooms, two bathrooms, two living areas, a full kitchen and a covered patio overlooking the backyard. Air conditioning runs throughout.",
		],
		photoCount: 22,
		heroAlt: "Front of the respite house at 6 Greenfields Street, Boodarie",
		rooms: [
			"5 bedrooms",
			"2 bathrooms",
			"2 living areas",
			"Kitchen",
			"Laundry",
		],
		amenities: [
			"Built-in wardrobes",
			"Fridge",
			"Oven and cooktop",
			"Microwave",
			"Air conditioning (7 units)",
			"TV",
			"Backyard with covered patio",
			"Parking",
		],
		safety: SAFETY,
		accessibility: [],
	},
	{
		slug: "30-Golden-Retreat-Perth",
		cdnFolder: "30-golden-retreat-perth",
		name: "Golden Retreat Perth",
		address: "30 Golden Retreat Perth",
		title: "Respite House in Bullsbrook, Perth: Now Open for Applications",
		description: [
			"Welcome to 30 Golden Retreat, our NDIS respite and short term accommodation (STA) home in Bullsbrook, Perth. It's designed with comfort, accessibility and independence in mind, in a quiet neighbourhood with a relaxed setting for participants. This home is now open for applications.",
			"The home features accessible interiors, spacious living areas and practical layouts that support ease of movement. Every detail has been carefully considered to create a space that is safe, comfortable and accommodating for individuals with diverse needs.",
		],
		photoCount: 9,
		hero: `${CDN}/30-golden-retreat-perth/IMG_1.jpeg`,
		heroAlt: "NDIS respite house at 30 Golden Retreat, Bullsbrook, Perth",
		badge: "Open for applications",
		rooms: [],
		amenities: [],
		safety: [],
		accessibility: [],
	},
	{
		slug: "34-Callistemon-Gardens-Baldivis",
		cdnFolder: "34-callistemon-gardens-baldivis",
		name: "Callistemon Gardens Baldivis",
		address: "34 Callistemon Gardens Baldivis",
		title: "34 Callistemon Gardens, Baldivis",
		description: [
			"Welcome to 34 Callistemon Gardens, our respite and short term accommodation (STA) home in Baldivis, Perth. It's a modern family home in a quiet street, offering a comfortable and welcoming place for participants to take a break.",
			"We're putting together more photos and a full list of features for this home. In the meantime, our team is happy to answer any questions about the home and availability.",
		],
		photoCount: 0,
		heroAlt: "Front of the respite house at 34 Callistemon Gardens, Baldivis",
		rooms: [],
		amenities: [],
		safety: [],
		accessibility: [],
	},
	{
		slug: "28-Tortorici-Way-Yangebup",
		cdnFolder: "28-tortorici-way-yangebup",
		name: "Tortorici Way Yangebup",
		address: "28 Tortorici Way Yangebup",
		title: "28 Tortorici Way, Yangebup",
		description: [
			"Welcome to 28 Tortorici Way, our respite and short term accommodation (STA) home in Yangebup, Perth. It's a modern home in a quiet street, offering a comfortable and welcoming place for participants to take a break.",
			"We're putting together more photos and a full list of features for this home. In the meantime, our team is happy to answer any questions about the home and availability.",
		],
		photoCount: 0,
		heroAlt: "Front of the respite house at 28 Tortorici Way, Yangebup",
		rooms: [],
		amenities: [],
		safety: [],
		accessibility: [],
	},
];

export const coverUrl = (house: House) =>
	`${CDN}/${house.cdnFolder}/cover.jpeg`;

export const photoUrls = (house: House) =>
	Array.from(
		{ length: house.photoCount },
		(_, i) => `${CDN}/${house.cdnFolder}/IMG_${i + 1}.jpeg`,
	);

export const getHouse = (slug: string) => {
	const house = houses.find((h) => h.slug === slug);
	if (!house) throw new Error(`Unknown house: ${slug}`);
	return house;
};
