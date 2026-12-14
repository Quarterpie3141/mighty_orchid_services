// Updates: news, write-ups and stories. Separate from /events, which stays a
// register of what is on. An event gets a listing there and, if it is worth
// writing about afterwards, a post here.
//
// To publish a new update: add one record to the array below. The hub page and
// the /updates/<slug> page both build themselves from this file. Nothing else
// needs touching.

export type UpdateCategory =
	| "NDIS & aged care"
	| "Our homes"
	| "Community"
	| "Our team";

export type ContentBlock =
	| { type: "paragraph"; text: string }
	| { type: "heading"; text: string }
	| { type: "quote"; text: string; attribution?: string }
	| { type: "link"; text: string; href: string }
	| {
			type: "image";
			src: string;
			alt?: string;
			caption?: string;
			fullWidth?: boolean;
	  }
	| {
			type: "video";
			src: string;
			poster?: string;
			captions?: string;
			caption?: string;
	  };

export interface UpdateItem {
	slug: string;
	title: string;
	category: UpdateCategory;
	date: string; // ISO format YYYY-MM-DD
	image?: string;
	imageAlt?: string;
	excerpt?: string;
	seoTitle?: string;
	seoDescription?: string;
	/** Optional link back to the event this post is about. */
	relatedEvent?: { slug: string; label: string };
	contentBlocks?: ContentBlock[];
}

export const updates: UpdateItem[] = [
	{
		slug: "idpwd-2026-perth",
		title: "Our first IDPwD event in Perth",
		category: "Community" as const,
		date: "2026-12-04",
		seoTitle: "Our First IDPwD Event in Perth | Mighty Orchid Services",
		seoDescription:
			"Ginger Houghton Knights of the Down Syndrome WA Advisory Network on being valued, being included and being a leader, at our first International Day of People With Disability event in Perth.",
		image: "/event-assets/idpwd2026/idpwd-2026-group.jpg",
		imageAlt:
			"Mighty Orchid Services and With Grace Support team with guests at our IDPwD event in Perth",
		excerpt:
			"Ginger Houghton Knights on being valued, being included and being a leader, at our first IDPwD event in Perth.",
		relatedEvent: {
			slug: "idpwd-2026",
			label: "International Day of People With Disability 2026",
		},
		contentBlocks: [
			{
				type: "paragraph" as const,
				text: "We have marked International Day of People With Disability in the Pilbara since 2024, at Tambrey Pavilion and then at the Red Earth Arts Precinct in Karratha. This year was our first in Perth, at Ellersdale Park Clubrooms in Warwick, hosted with With Grace Support.",
			},
			{
				type: "image" as const,
				src: "/event-assets/idpwd2026/idpwd-2026.jpg",
				alt: "Guests seated in the main hall at Ellersdale Park Clubrooms",
				caption: "The main hall at Ellersdale Park Clubrooms, Warwick",
			},
			{
				type: "paragraph" as const,
				text: "We were nervous about it. You book a venue, you send the invitations, and then you spend the morning wondering whether anyone will walk through the door. People walked through the door. They stayed, they talked to each other, and some of them were still talking long after the official part had finished.",
			},
			{
				type: "image" as const,
				src: "/event-assets/idpwd2026/idpwd-2026-sensory-stall.jpg",
				alt: "Guests trying the sensory activities at the With Grace Support stall",
				caption: "Trying out the sensory activities at the With Grace Support stall",
			},
			{
				type: "paragraph" as const,
				text: "Prashadini Fernando opened for Mighty Orchid Services and Tayla Coveney spoke for With Grace Support. Both talked about what good support actually looks like from one day to the next, rather than how it reads in a plan.",
			},
			{
				type: "paragraph" as const,
				text: "Then Ginger spoke, and the room went quiet.",
			},
			{
				type: "heading" as const,
				text: "“Being included is not a big fancy thing”",
			},
			{
				type: "paragraph" as const,
				text: "Ginger Houghton Knights is a member of the Down Syndrome WA Advisory Network. She told us she wanted to talk about three things, not three feelings: being valued, being included, and being a leader.",
			},
			{
				type: "paragraph" as const,
				text: "She started by explaining Down syndrome to a room that mostly thought it already understood it. It is a genetic condition, she said, not a disease and not an illness. An extra 21st chromosome in every cell. Some people call it the fabulous gene. And every person who has it is an individual, in the same way every person is.",
			},
			{
				type: "paragraph" as const,
				text: "Then she asked the room to raise a hand if they liked who they are. Hands went up. She asked us to raise a hand if we liked how we look, and thanked us, and pointed out how many hands there were. Most of us feel good about ourselves. People with Down syndrome feel the same way. A recent study found that 97% of people with Down syndrome like who they are, and 96% like how they look.",
			},
			{
				type: "paragraph" as const,
				text: "It is a very effective way to make a point. You cannot really argue with a room full of your own raised hands.",
			},
			{
				type: "heading" as const,
				text: "What inclusion actually means",
			},
			{
				type: "quote" as const,
				text: "Being included is not a big fancy thing. It is a small thing. It is being asked, not told. It is being invited, not left out. It is people talking to me, not about me. It is being given time to say what I want to say.",
				attribution: "Ginger Houghton Knights",
			},
			{
				type: "paragraph" as const,
				text: "And then the line that has stayed with us since.",
			},
			{
				type: "quote" as const,
				text: "When I am included, I can show people what I can do. When I am left out, nobody ever finds out.",
				attribution: "Ginger Houghton Knights",
			},
			{
				type: "paragraph" as const,
				text: "She has plenty to show. Ginger is about to be certified as a dance instructor and plans to start her own business teaching classes, including extra classes for other people with Down syndrome. She is setting up a mobile beauty business. This year she was MC at the Down Syndrome WA gala in front of 450 people, and she spoke to a graduating class of medical students at Curtin University about treating people with Down syndrome and their families with respect, patience and kindness. She is working towards moving out and living independently, and working on getting her driver's licence.",
			},
			{
				type: "heading" as const,
				text: "On leadership",
			},
			{
				type: "quote" as const,
				text: "Being a leader does not mean being the loudest, or the boss. For me, being a leader means going first so that others can follow.",
				attribution: "Ginger Houghton Knights",
			},
			{
				type: "paragraph" as const,
				text: "She was honest that it feels exciting and a bit scary, and that she does it anyway. She talked about needing help with some things, and that this is fine, because every leader needs a team. And she said that when she leads, she is showing young people with disability what is possible.",
			},
			{
				type: "quote" as const,
				text: "I want them to look at me and think, if you can do it, so can I.",
				attribution: "Ginger Houghton Knights",
			},
			{
				type: "heading" as const,
				text: "Her challenge to the room",
			},
			{
				type: "paragraph" as const,
				text: "Ginger left us with three things to remember. Down syndrome is not an illness, it is part of who we are. People with Down syndrome are happy in their own skin. And people with Down syndrome live full lives, contribute to their communities, and can be leaders too.",
			},
			{
				type: "paragraph" as const,
				text: "Then she set the room a challenge: include someone this week. Invite them. Ask them. Listen to them. Give them a chance to lead.",
			},
			{
				type: "quote" as const,
				text: "Being included makes me feel valued. Being valued helps me lead, and leading lets me help others. Being included is a circle, and you can be part of it.",
				attribution: "Ginger Houghton Knights",
			},
			{
				type: "heading" as const,
				text: "We want to do this every year",
			},
			{
				type: "paragraph" as const,
				text: "This was our first IDPwD event in Perth and we would like it to be the first of many. We are already planning 2027, and this time we are starting six months out instead of six weeks.",
			},
			{
				type: "paragraph" as const,
				text: "If you would like to be involved we would like to hear from you. We are looking for volunteers, whether you can spare an hour or the whole day; stallholders, especially local services, community groups and small businesses; and speakers, particularly people with lived experience. Email info@mtos.com.au.",
			},
			{
				type: "paragraph" as const,
				text: "Our thanks to Ginger, to Down Syndrome WA, and to everyone who came, spoke, set up, packed down and stayed behind to keep talking.",
			},
		],
	},
].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

export default updates;
