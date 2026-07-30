import "./globals.css";
import Navbar from "@/components/Navbar";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
config.autoAddCss = false;
import "./nprogress.css";
import { Analytics } from "@vercel/analytics/react";
import Chat from "@/components/Chat";
import ClientTopProgressBar from "@/components/ClientTopProgressBar";

export const metadata = {
	title: "Jyothi Pinnapuram | SEO Analyst & Digital Marketing Specialist",

	description:
		"Jyothi Pinnapuram — SEO Analyst specializing in Technical SEO, On-Page Optimization, Keyword Research, and Content Strategy, with hands-on frontend development experience in Next.js.",

	author: "Jyothi Pinnapuram",
	siteUrl: "https://www.jyothi.my.id",
	applicationName: "Jyothi Pinnapuram Portfolio",

	keywords: [
		"Jyothi Pinnapuram",
		"SEO Analyst",
		"SEO Analyst portfolio",
		"Technical SEO",
		"On-Page SEO",
		"Digital Marketing Specialist",
		"Keyword Research",
		"AEO GEO SEO",
	],

	openGraph: {
		type: "website",
		url: "https://www.jyothi.my.id",
		title: "Jyothi Pinnapuram | SEO Analyst & Digital Marketing Specialist",
		site_name: "Jyothi Pinnapuram | Portfolio",
		description: "SEO Analyst and Digital Marketing Specialist. This is my portfolio website.",
		width: 1200,
		height: 630,
		images: [
			{
				url: "/og-image-rev.png",
				alt: "Jyothi Pinnapuram Portfolio",
			},
		],
	},
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body>
				<ClientTopProgressBar />
				<Navbar />
				{children}
				<Chat />
				<Analytics />
			</body>
		</html>
	);
}
