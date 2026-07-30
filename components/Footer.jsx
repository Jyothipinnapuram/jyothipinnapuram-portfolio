"use client";
import { motion } from "framer-motion";
import Link from "next/link";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
	return (
		<div className="flex justify-center items-center flex-col mt-5 overflow-hidden">
			
			{/* CTA Section */}
			<div className="flex justify-center items-center flex-col mt-5 self-center min-h-[50vh] border-b border-gray-200 min-w-[85vw] px-6">
				<Link href="/#contact">
					<motion.h2
						className="text-sm md:text-lg font-medium text-center text-gray-500 uppercase tracking-[0.3rem] md:tracking-[0.5rem] hover:text-gray-700 transition-all duration-300"
						initial={{
							opacity: 0,
							x: -100,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							delay: 0.2,
						}}>
						Need SEO Growth & Digital Results?
					</motion.h2>

					<motion.h1
						className="text-4xl md:text-7xl font-semibold mt-4 text-center text-black hover:text-gray-700 transition-all duration-300 leading-tight"
						initial={{
							opacity: 0,
							x: 100,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							delay: 0.5,
						}}>
						Get In Touch{" "}
						<FontAwesomeIcon
							icon={faArrowRight}
							className="text-3xl md:text-5xl ml-2"
						/>
					</motion.h1>
				</Link>
			</div>

			{/* Footer Bottom */}
			<footer className="flex justify-center items-center flex-col my-6">
				<p className="text-gray-500 text-sm text-center">
					© {new Date().getFullYear()} All Rights Reserved
				</p>

				<p className="text-gray-800 text-lg font-medium mt-1">
					Jyothi Pinnapuram
				</p>

				<p className="text-gray-500 text-sm mt-1 text-center">
					SEO Analyst • Digital Marketer • Website Growth Strategist
				</p>
			</footer>
		</div>
	);
}