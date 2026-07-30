"use client";
import Link from "next/link";
import Hr from "@/components/Hr";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCode } from "@fortawesome/free-solid-svg-icons";

const role = {
	company: "Xiphias Immigration",
	position: "SEO Analyst",
	type: "Full-time",
	period: "Aug 2025 – May 2026",
	summary:
		"Led end-to-end SEO across Xiphias Immigration and its sister brands, Xiphias Superfoods and Xiphias Projects — optimizing 600+ pages, running technical SEO and keyword strategy, and managing content and social media throughout.",
	skills: ["Technical SEO", "Keyword Research", "GA4", "Content Strategy"],
};

function Title() {
	return (
		<div className="mt-16 flex flex-col justify-start items-center w-full pl-10 md:pl-32">
			<div className="flex justify-center items-center flex-col my-5 self-start">
				<Hr variant="long"></Hr>
				<motion.h1
					className="text-3xl font-bold mt-3"
					initial={{ opacity: 0, x: -200 }}
					whileInView={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.3, type: "spring" }}>
					Professional Experience
				</motion.h1>
			</div>
		</div>
	);
}

export default function Experience() {
	return (
		<>
			<Title />
			<div className="mx-auto container px-6 py-6 flex justify-center">
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.5 }}
					className="w-full max-w-3xl bg-white/20 backdrop-blur-sm border border-gray-300/30 rounded-2xl p-6 md:p-8 shadow-lg">
					<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
						<div>
							<h3 className="font-bold text-2xl text-black">
								{role.company}
							</h3>
							<h4 className="text-gray-600">
								{role.position} • {role.type}
							</h4>
						</div>
						<span className="text-sm font-medium text-gray-500 whitespace-nowrap">
							{role.period}
						</span>
					</div>

					<p className="text-gray-600 leading-relaxed mb-4">
						{role.summary}
					</p>

					<div className="flex flex-wrap gap-2 mb-2">
						{role.skills.map((skill, idx) => (
							<span
								key={idx}
								className="bg-gray-200/60 border border-gray-400/40 text-black px-3 py-1 rounded-full text-sm font-medium">
								{skill}
							</span>
						))}
					</div>

					<div className="flex items-center gap-2 text-sm text-gray-500 mt-3">
						<FontAwesomeIcon icon={faCode} />
						<span>Also contributed to the frontend rebuild of the site in Next.js</span>
					</div>

					<Link
						href="/projects"
						className="inline-flex items-center gap-2 mt-6 font-medium text-black hover:gap-3 transition-all duration-300">
						See the detailed work & live links
						<FontAwesomeIcon icon={faArrowRight} className="text-sm" />
					</Link>
				</motion.div>
			</div>
		</>
	);
}
