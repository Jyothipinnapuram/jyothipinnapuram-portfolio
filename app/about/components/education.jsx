import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faMedal,
	faGraduationCap,
	faTrophy,
	faAward,
	faChevronDown,
	faChevronUp,
} from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Me4 from "@/public/image/me4.jpeg";
import Me5 from "@/public/image/me5.jpg";
import Me6 from "@/public/image/me6.jpg";

function Wrapper({ children }) {
	return (
		<div className="mx-auto container gap-10 p-10 grid grid-cols-1 my-10">
			<motion.div
				className="flex justify-center items-start flex-col mb-5"
				initial={{
					opacity: 0,
					y: 50,
				}}
				whileInView={{
					opacity: 1,
					y: 0,
				}}
				transition={{
					delay: 0.3,
					duration: 0.8,
					type: "spring",
					stiffness: 100,
				}}>
				{children}
			</motion.div>
		</div>
	);
}

export default function Education() {
	const [isExpanded, setIsExpanded] = useState(false);

	const achievementsByYear = {
		2025: [
			{
				icon: faGraduationCap,
				title: "Bachelor of Technology Completed",
				subtitle: "Computer Science & Engineering",
				date: "May 2025",
				color: "from-blue-500 to-indigo-600",
			},
			{
				icon: faAward,
				title: "Google Certification",
				subtitle: "Fundamentals of Digital Marketing",
				date: "Jun 2025",
				color: "from-green-500 to-emerald-600",
			},
		],
		2024: [
			{
				icon: faMedal,
				title: "Digital Marketing Internship",
				subtitle: "Worked on SEO, Content & Ads Campaigns",
				date: "May 2024",
				color: "from-yellow-400 to-orange-500",
			},
			{
				icon: faAward,
				title: "HubSpot Certification",
				subtitle: "Content Marketing",
				date: "Aug 2024",
				color: "from-purple-500 to-pink-600",
			},
			{
				icon: faTrophy,
				title: "Meta Certification",
				subtitle: "Social Media Marketing",
				date: "Nov 2024",
				color: "from-cyan-500 to-blue-600",
			},
		],
	};

	const allAchievements = Object.entries(achievementsByYear)
		.sort(([a], [b]) => parseInt(b) - parseInt(a))
		.flatMap(([year, achievements]) =>
			achievements.map((achievement) => ({ ...achievement, year }))
		);

	const visibleAchievements = isExpanded
		? allAchievements
		: allAchievements.slice(0, 4);

	const hasMoreAchievements = allAchievements.length > 4;

	return (
		<Wrapper>
			<section className="grid gap-8 md:gap-12">
				<motion.div
					className="text-center space-y-2"
					initial={{ opacity: 0, y: 30 }}
					whileInView={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}>
					<h1 className="text-3xl md:text-4xl font-bold tracking-tighter">
						Education
					</h1>
					<p className="text-muted-foreground max-w-[800px] mx-auto">
						Get to know more about my educational background.
					</p>
				</motion.div>

				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					<motion.div
						className="px-5"
						initial={{ opacity: 0, x: -50 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, delay: 0.2 }}>
						<div className="font-medium text-lg mb-4">
							2021 - 2025
						</div>

						<div>
							<h2 className="font-semibold text-xl">
								K.L.M College of Engineering for Women
							</h2>
							<h3 className="text-md font-normal mb-3">
								B.Tech - Computer Science & Engineering
							</h3>

							<div className="gap-4 mb-4 flex items-stretch md:h-[300px] xl:h-[400px]">
								<div className="flex-[1] transition-all duration-300 ease-in-out hover:flex-[3] group">
									<Image
										src={Me5}
										width={400}
										height={225}
										alt="College"
										className="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
									/>
								</div>

								<div className="flex-[1] transition-all duration-300 ease-in-out hover:flex-[3] group">
									<Image
										src={Me4}
										width={400}
										height={225}
										alt="College"
										className="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
									/>
								</div>

								<div className="flex-[1] transition-all duration-300 ease-in-out hover:flex-[3] group">
									<Image
										src={Me6}
										width={400}
										height={225}
										alt="College"
										className="rounded-lg w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300 ease-in-out"
									/>
								</div>
							</div>

							<div className="flex items-center gap-2">
								<p className="text-gray-600 text-justify title text-lg">
									I completed my{" "}
									<span className="text-black font-medium">
										Bachelor of Technology in Computer Science & Engineering
									</span>{" "}
									from{" "}
									<span className="text-black font-medium">
										K.L.M College of Engineering for Women
									</span>
									. During my academic journey, I built a strong
									foundation in programming, web technologies,
									and digital systems.
									<br />
									<br />
									My technical background helped me develop strong
									analytical thinking, problem-solving skills, and
									a passion for digital growth strategies.
									<br />
									<br />
									Alongside academics, I pursued certifications and
									practical learning in{" "}
									<span className="text-black font-medium">
										SEO, Digital Marketing, Content Strategy,
										and Analytics
									</span>
									, which shaped my current career path as an SEO Analyst.
								</p>
							</div>

							<div className="flex flex-wrap gap-2 mt-4 text-sm">
								<div className="bg-gray-300 text-black px-2 py-1 rounded-2xl">
									GPA: 75.91%
								</div>
							</div>
						</div>
					</motion.div>

					<motion.div
						className="flex flex-col justify-start px-5 md:px-0"
						initial={{ opacity: 0, x: 50 }}
						whileInView={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.8, delay: 0.4 }}>
						<h2 className="font-semibold text-xl mt-7">
							Achievements
						</h2>
						<p className="text-md font-normal mb-3 md:mb-6">
							Some of my milestones during study and career growth.
						</p>

						<div className="relative">
							<div className="space-y-4">
								<AnimatePresence>
									{visibleAchievements.map(
										(achievement, index) => (
											<motion.div
												key={`${achievement.year}-${index}`}
												className="group"
												initial={{ opacity: 0, y: 20 }}
												animate={{ opacity: 1, y: 0 }}
												exit={{ opacity: 0, y: -20 }}
												transition={{
													duration: 0.5,
													delay: index * 0.05,
												}}>
												{index === 0 ||
												visibleAchievements[index - 1]?.year !==
													achievement.year ? (
													<div className="flex items-center gap-3 mb-3 mt-2">
														<div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
															<span className="text-xs font-bold text-gray-600">
																{achievement.year}
															</span>
														</div>
														<div className="flex-1 h-px bg-gradient-to-r from-gray-300 to-transparent"></div>
													</div>
												) : null}

												<div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-4 shadow-lg hover:bg-white/30 transition-all duration-300 hover:shadow-xl grayscale hover:grayscale-0">
													<div className="flex items-center gap-4">
														<div
															className={`aspect-square w-10 rounded-full bg-gradient-to-r ${achievement.color} flex items-center justify-center text-primary-foreground`}>
															<FontAwesomeIcon
																icon={achievement.icon}
																className="text-white h-5 w-5"
															/>
														</div>

														<div>
															<h3 className="font-medium">
																{achievement.title}
															</h3>
															<p className="text-sm">
																{achievement.subtitle}
															</p>
															<div className="text-xs text-gray-500 mt-1">
																{achievement.date}
															</div>
														</div>
													</div>
												</div>
											</motion.div>
										)
									)}
								</AnimatePresence>
							</div>

							{hasMoreAchievements && (
								<motion.div
									className="flex justify-center mt-6"
									initial={{ opacity: 0 }}
									animate={{ opacity: 1 }}
									transition={{ delay: 0.5 }}>
									<button
										onClick={() => setIsExpanded(!isExpanded)}
										className="flex items-center gap-2 px-6 py-3 bg-white/30 backdrop-blur-md border border-white/40 rounded-full hover:bg-white/40 transition-all duration-300 text-sm font-medium shadow-lg hover:shadow-xl">
										<span>
											{isExpanded
												? "Show Less"
												: `Show ${allAchievements.length - 4} More`}
										</span>

										<FontAwesomeIcon
											icon={
												isExpanded
													? faChevronUp
													: faChevronDown
											}
											className="h-3 w-3 transition-transform duration-300"
										/>
									</button>
								</motion.div>
							)}
						</div>
					</motion.div>
				</div>
			</section>
		</Wrapper>
	);
}