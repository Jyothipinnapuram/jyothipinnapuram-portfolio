import Image from "next/image";
import { motion } from "framer-motion";
import Me1 from "@/public/image/me1.jpg";
import Me2 from "@/public/image/me2.jpg";
import Me3 from "@/public/image/me3.jpg";
import Hr from "@/components/Hr";

function Title() {
	return (
		<div className="mt-10 flex flex-col justify-start items-center w-full pl-10 md:pl-32">
			<div className="flex justify-center items-center flex-col my-5 self-start">
				<Hr variant="long" />
				<h1 className="text-3xl font-bold mt-3">About Me</h1>
			</div>
		</div>
	);
}

export default function About() {
	return (
		<>
			<Title />
			<div className="relative mx-auto container gap-4 px-10 grid grid-cols-1 md:grid-cols-2 mb-10">
				<div className="flex justify-center items-start flex-col mb-5">
					<div className="images relative w-full aspect-square">
						<div className="absolute top-28 left-10 w-[50%] aspect-square grayscale hover:grayscale-0 transition-all ease duration-300">
							<motion.div
								initial={{ opacity: 0, scale: 0.5, x: 100 }}
								whileInView={{
									opacity: 1,
									scale: 1,
									x: 0,
								}}
								className="w-full h-full">
								<Image
									src={Me1}
									alt="Jyothi Pinnapuram"
									layout="fill"
									objectFit="cover"
									placeholder="blur"
								/>
							</motion.div>
						</div>

						<div className="absolute top-16 right-28 w-[30%] aspect-square grayscale hover:grayscale-0 transition-all ease duration-300">
							<motion.div
								initial={{
									opacity: 0,
									scale: 0.5,
									x: -100,
								}}
								whileInView={{
									opacity: 1,
									scale: 1,
									x: 0,
								}}
								transition={{ delay: 0.3 }}
								className="w-full h-full">
								<Image
									src={Me2}
									alt="Jyothi Pinnapuram"
									layout="fill"
									objectFit="cover"
									placeholder="blur"
								/>
							</motion.div>
						</div>

						<div className="absolute bottom-16 right-20 w-[40%] aspect-square grayscale hover:grayscale-0 transition-all ease duration-300">
							<motion.div
								initial={{
									opacity: 0,
									scale: 0.5,
									x: -100,
								}}
								whileInView={{
									opacity: 1,
									scale: 1,
									x: 0,
								}}
								transition={{
									delay: 0.5,
								}}
								className="w-full h-full">
								<Image
									src={Me3}
									alt="Jyothi Pinnapuram"
									layout="fill"
									objectFit="cover"
									placeholder="blur"
								/>
							</motion.div>
						</div>
					</div>
				</div>

				<motion.div
					className="flex justify-center items-start flex-col mb-5 md:px-10"
					initial={{
						opacity: 0,
						x: 200,
					}}
					whileInView={{
						opacity: 1,
						x: 0,
					}}
					transition={{
						delay: 0.5,
						type: "spring",
					}}>
					<h2 className="text-2xl font-bold tracking-wider mb-3">
						Jyothi Pinnapuram
					</h2>

					<p className="text-gray-600 text-justify title text-lg leading-relaxed">
						I&apos;m an{" "}
						<span className="text-black font-medium">
							SEO Analyst & Website Developer
						</span>{" "}
						with a{" "}
						<span className="text-black font-medium">
							Computer Science
						</span>{" "}
						background, combining technical expertise with digital
						marketing. I enjoy building modern websites, optimizing
						them for search engines, and creating digital
						experiences that are fast, responsive, and
						user-friendly.

						<br />
						<br />

						My expertise includes{" "}
						<span className="text-black font-medium">
							On-Page SEO, Technical SEO, Keyword Research,
							Content Strategy, Website Development, Performance
							Marketing, and Website Maintenance.
						</span>{" "}
						I&apos;have worked on live projects using{" "}
						<span className="text-black font-medium">
							Next.js, React.js, WordPress, Shopify, and
							Hostinger
						</span>
						, helping businesses improve their online presence by
						building responsive websites, optimizing site
						performance, resolving technical SEO issues, and
						creating content that drives organic growth.

						<br />
						<br />

						I regularly work with{" "}
						<span className="text-black font-medium">
							Google Search Console, Google Analytics, Google Tag
							Manager, PageSpeed Insights, Ahrefs, SEMrush, and
							Hostinger
						</span>{" "}
						to monitor website performance, improve search
						visibility, maintain website health, and identify
						opportunities for continuous growth. I&apos;m passionate
						about learning new technologies and staying up to date
						with the latest trends in SEO, web development, and
						digital marketing to deliver meaningful results.
					</p>
				</motion.div>
			</div>
		</>
	);
}