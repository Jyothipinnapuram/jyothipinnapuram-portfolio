"use client";
import { useState, useEffect, use } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import jsonData from "@/json/data.json";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import {
	faArrowUpRightFromSquare,
	faChevronLeft,
	faCheck,
} from "@fortawesome/free-solid-svg-icons";
import NotFound from "@/app/not-found";
import BlurImage from "@/public/image/placeholder/blur.jpg";
import FixedButon from "@/components/FixedButton";

function LoadingState() {
	return (
		<div className="relative min-h-screen w-full p-10 flex flex-col items-center gap-6">
			<div className="animate-pulse bg-neutral-300 h-[45vh] w-full max-w-6xl rounded-2xl mt-16"></div>
			<div className="animate-pulse bg-neutral-300 h-10 w-2/3 max-w-2xl rounded"></div>
			<div className="animate-pulse bg-neutral-300 h-24 w-full max-w-4xl rounded"></div>
		</div>
	);
}

function Page(props) {
	const params = use(props.params);
	const [data, setData] = useState(null);

	useEffect(() => {
		const selectedData = jsonData.Projects.find(
			(item) => item.slug === params.slug
		);
		setData(selectedData === undefined ? "404" : selectedData);
	}, [params.slug]);

	if (data === "404") {
		return <NotFound />;
	}

	if (!data) {
		return <LoadingState />;
	}

	return (
		<div className="relative min-h-screen w-full pb-24">
			<FixedButon href="/projects">
				<FontAwesomeIcon icon={faChevronLeft} className="text-black pr-10" />
			</FixedButon>

			{/* Hero image */}
			<div className="relative w-full h-[45vh] md:h-[55vh] mt-16 bg-gray-300 overflow-hidden">
				<Image
					src={data.thumbnail}
					alt={`${data.title} hero screenshot`}
					fill
					priority
					className="object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
				<div className="absolute bottom-0 left-0 p-8 md:p-14 max-w-4xl">
					<h2 className="uppercase font-medium text-sm tracking-[6px] text-gray-200 mb-2">
						Project · {data.year}
					</h2>
					<h1 className="text-4xl md:text-6xl font-bold text-white">
						{data.title}
					</h1>
				</div>
			</div>

			{/* Meta bar */}
			<div className="container mx-auto px-6 md:px-10 -mt-8 relative z-10">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
					<div className="flex flex-wrap gap-2">
						{data.tech.map((t, i) => (
							<span
								key={i}
								className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
								{t}
							</span>
						))}
					</div>

					<div className="flex items-center gap-4 shrink-0">
						{data.preview && (
							<a
								href={data.preview}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 bg-black text-white px-5 py-2.5 rounded-xl font-medium hover:bg-gray-800 transition-all duration-300">
								Visit Website
								<FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-sm" />
							</a>
						)}
						{data.code && (
							<a
								href={data.code}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 border border-gray-300 px-5 py-2.5 rounded-xl font-medium hover:bg-gray-50 transition-all duration-300">
								<FontAwesomeIcon icon={faGithub} />
								Code
							</a>
						)}
					</div>
				</motion.div>
			</div>

			{/* Description + Highlights */}
			<div className="container mx-auto px-6 md:px-10 mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
				<div className="md:col-span-2">
					<h2 className="uppercase font-medium text-sm tracking-[6px] text-gray-400 mb-4">
						About This Project
					</h2>
					<div className="space-y-5">
						{data.desc.map((paragraph, index) => (
							<p
								key={index}
								className="text-lg text-gray-600 leading-relaxed text-justify">
								{paragraph}
							</p>
						))}
					</div>
				</div>

				{data.highlights && data.highlights.length > 0 && (
					<div>
						<h2 className="uppercase font-medium text-sm tracking-[6px] text-gray-400 mb-4">
							Key Highlights
						</h2>
						<ul className="space-y-3">
							{data.highlights.map((point, index) => (
								<li key={index} className="flex items-start gap-3">
									<span className="mt-1 flex-shrink-0 w-5 h-5 rounded-full bg-black text-white flex items-center justify-center">
										<FontAwesomeIcon icon={faCheck} className="text-[10px]" />
									</span>
									<span className="text-gray-600 leading-relaxed">
										{point}
									</span>
								</li>
							))}
						</ul>
					</div>
				)}
			</div>

			{/* Gallery */}
			{data.images && data.images.length > 0 && (
				<div className="container mx-auto px-6 md:px-10 mt-16">
					<h2 className="uppercase font-medium text-sm tracking-[6px] text-gray-400 mb-6">
						Gallery
					</h2>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
						{data.images.map((image, index) => (
							<motion.div
								key={index}
								initial={{ opacity: 0, y: 20 }}
								whileInView={{ opacity: 1, y: 0 }}
								transition={{ duration: 0.5, delay: index * 0.1 }}
								className="relative w-full aspect-video rounded-xl overflow-hidden bg-gray-100 shadow-sm border border-gray-200">
								<Image
									src={image}
									alt={`${data.title} screenshot ${index + 1}`}
									fill
									className="object-contain"
									blurDataURL={BlurImage.src}
								/>
							</motion.div>
						))}
					</div>
				</div>
			)}

			{/* Bottom CTA */}
			<div className="container mx-auto px-6 md:px-10 mt-16 flex justify-center">
				<Link
					href="/projects"
					className="inline-flex items-center gap-2 font-medium text-gray-700 hover:text-black hover:gap-3 transition-all duration-300">
					<FontAwesomeIcon icon={faChevronLeft} className="text-sm" />
					Back to all projects
				</Link>
			</div>
		</div>
	);
}

export default Page;
