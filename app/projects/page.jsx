"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Image from "next/image";

import jsonData from "@/json/data.json";
import Button from "@/components/Button";
import Hr from "@/components/Hr";
import FixedButon from "@/components/FixedButton";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faChevronLeft,
	faArrowUpRightFromSquare,
	faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

export default function Page() {
	const projects = jsonData.Projects.filter((p) => p.show);
	const featured = projects.find((p) => p.slug === "xiphias-immigration");
	const rest = projects.filter((p) => p.slug !== "xiphias-immigration");

	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	return (
		<main className="overflow-hidden">
			{/* Back Button */}
			<FixedButon href="/#projects">
				<FontAwesomeIcon icon={faChevronLeft} className="text-black pr-10" />
			</FixedButon>

			{/* Hero Section */}
			<div className="w-full pt-24 pb-10 pl-10 md:pl-32 pr-10">
				<h1 className="text-black text-5xl md:text-7xl font-bold">
					My Projects
				</h1>
				<Hr />
				<p className="title text-lg md:text-xl mt-4 tracking-wide text-gray-600 leading-[1.7rem] mb-2 max-w-xl">
	A collection of the projects I&apos;ve worked on and the experience I&apos;ve gained as an SEO Analyst.
				</p>
			</div>

			{/* Featured Project */}
			{featured && (
				<>
					<div className="mt-6 w-full pl-10 md:pl-32">
						<Hr variant="long" />
						<h2 className="text-3xl font-bold mt-3">My Best Work</h2>
					</div>

					<div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-10 mt-10 mb-20 items-center">
						<div className="relative w-full h-[300px] md:h-[400px] rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
							<Image
								src={featured.thumbnail}
								alt={`${featured.title} screenshot`}
								fill
								className="object-contain"
							/>
						</div>

						<div>
							<h3 className="text-3xl font-bold mb-1">{featured.title}</h3>
							<p className="text-sm text-gray-500 mb-4">{featured.year}</p>

							<p className="text-gray-600 leading-relaxed mb-5">
								{featured.desc[0]}
							</p>

							<div className="flex flex-wrap gap-2 mb-6">
								{featured.tech.map((t, i) => (
									<span
										key={i}
										className="px-3 py-1 bg-gray-800 text-white rounded-full text-sm">
										{t}
									</span>
								))}
							</div>

							<div className="flex flex-wrap gap-3">
								{featured.preview && (
									<Button variation="secondary">
										<a href={featured.preview} target="_blank" rel="noopener noreferrer">
											Visit Website{" "}
											<FontAwesomeIcon icon={faArrowUpRightFromSquare} className="ml-2 text-sm" />
										</a>
									</Button>
								)}
								<Button variation="primary">
									<Link href={`/projects/${featured.slug}`}>
										View Full Details
									</Link>
								</Button>
							</div>
						</div>
					</div>
				</>
			)}

			{/* Other Projects */}
			<div className="w-full pl-10 md:pl-32">
				<Hr variant="long" />
				<h2 className="text-3xl font-bold mt-3">Other Projects</h2>
			</div>

			<div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-10 mt-10 mb-20">
				{rest.map((project, index) => (
					<motion.div
						key={project.slug}
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5, delay: index * 0.1 }}
						className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
						<div className="relative w-full h-[400px] bg-gray-100">
							<Image
								src={project.thumbnail}
								alt={`${project.title} screenshot`}
								fill
								className="object-contain"
							/>
						</div>

						<div className="p-6">
							<div className="flex items-center justify-between mb-2">
								<h3 className="text-2xl font-bold">{project.title}</h3>
								<span className="text-sm text-gray-400">{project.year}</span>
							</div>

							<p className="text-gray-600 leading-relaxed mb-4">
								{project.desc[0]}
							</p>

							<div className="flex flex-wrap gap-2 mb-5">
								{project.tech.slice(0, 4).map((t, i) => (
									<span
										key={i}
										className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
										{t}
									</span>
								))}
							</div>

							<div className="flex items-center justify-between">
								{project.preview ? (
									<a
										href={project.preview}
										target="_blank"
										rel="noopener noreferrer"
										className="underline font-medium text-black">
										Visit Website{" "}
										<FontAwesomeIcon icon={faArrowUpRightFromSquare} className="ml-1 text-xs" />
									</a>
								) : (
									<span />
								)}

								<Link
									href={`/projects/${project.slug}`}
									className="inline-flex items-center gap-1 font-medium text-gray-700 hover:gap-2 transition-all duration-300">
									Details <FontAwesomeIcon icon={faArrowRight} className="text-xs" />
								</Link>
							</div>
						</div>
					</motion.div>
				))}
			</div>
		</main>
	);
}
