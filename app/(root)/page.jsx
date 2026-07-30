"use client";

import Image from "next/legacy/image";
import { motion } from "framer-motion";
import Link from "next/link";
import Head from "next/head";
import { FullPageWrapper, Section } from "@/components/FullPage";

// components
import Button from "@/components/Button";
import Hr from "@/components/Hr";

// images
import Me from "@/public/image/jyothi-hero.webp";
import MeAbout from "@/public/image/me2.jpg";
import Setup from "@/public/image/setup.jpg";
import ProjectAll from "@/public/image/projects.png";

// icons
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faPhone } from "@fortawesome/free-solid-svg-icons";

const MyPage = () => {
	return (
		<FullPageWrapper>

			<Head>
				<title>Jyothi Pinnapuram | SEO Analyst Portfolio</title>
				<meta
					name="description"
					content="SEO Analyst skilled in Technical SEO, On-Page SEO, Keyword Research, Google Ads, Content Strategy and Digital Marketing."
				/>
			</Head>

			{/* HOME */}
			<Section>
				<div className="mx-auto container grid grid-cols-1 md:grid-cols-3 gap-4 pt-28 pb-10 px-10 overflow-hidden md:px-20">

					<motion.div
						className="col-span-2 flex flex-col justify-center items-center md:items-start text-center md:text-start"
						initial={{ x: -100, opacity: 0 }}
						whileInView={{ x: 0, opacity: 1 }}
						transition={{ type: "spring" }}>

						<div className="block md:hidden my-10">
							<div className="bg-slate-500 rounded-full h-60 w-60 grayscale hover:grayscale-0 transition-all duration-300">
								<Image
									src={Me}
									width={500}
									height={500}
									alt="Jyothi Pinnapuram"
									placeholder="blur"
									className="rounded-full object-cover"
								/>
							</div>
						</div>

						<h3 className="uppercase text-xl mb-3 tracking-[.5rem] text-gray-500">
							Jyothi Pinnapuram
						</h3>

<h1 className="text-black text-4xl md:text-5xl lg:text-6xl font-bold my-3 leading-tight">
	SEO Analyst & Web Developer
</h1>

<p className="title text-md xl:text-xl mt-4 tracking-wider text-gray-500 leading-[1.8rem] max-w-2xl">
  I&apos;m an <strong>SEO Analyst</strong> with a <strong>Computer Science</strong> background, combining technical expertise with search optimization. I specialize in <strong>On-Page SEO</strong>, <strong>Technical SEO</strong>, <strong>Content Writing</strong>, and <strong>Website Development</strong>. From improving site architecture and fixing technical issues to creating optimized content and building responsive websites, I focus on delivering websites that perform well for both users and search engines.
</p>

						<div className="flex gap-4 mt-10">
							<Button variation="primary">
								<Link href="/docs/cv.pdf" target="_blank">
									Download CV
								</Link>
							</Button>

							<Button variation="secondary">
								<a href="#contact">Contact Me</a>
							</Button>
						</div>
					</motion.div>

					<div className="hidden md:flex justify-center items-center">
						<div className="rounded-full grayscale hover:grayscale-0 transition-all duration-300">
							<Image
								src={Me}
								width={420}
								height={520}
								alt="Jyothi"
								placeholder="blur"
								className="rounded-full object-cover"
							/>
						</div>
					</div>

				</div>
			</Section>

			{/* ABOUT */}
			<Section>
				<div className="relative md:h-screen w-screen flex justify-center items-center overflow-hidden">

					<div className="z-0 md:absolute top-1/4 md:right-[10%]">
						<div className="bg-slate-300 h-[400px] md:h-[600px] w-[80vw] md:w-[30vw] grayscale hover:grayscale-0">
							<Image
								src={MeAbout}
								layout="fill"
								alt="About"
								placeholder="blur"
								className="object-cover"
							/>
						</div>
					</div>

					<div className="z-10 absolute md:left-[10%] top-[60%] md:top-1/3 px-10 max-w-xl">

<h1 className="text-black text-5xl md:text-6xl lg:text-7xl font-bold whitespace-nowrap">
	About Me
</h1>

						<Hr />

<p className="title text-xl mt-5 text-gray-500 leading-[1.8rem] mb-5">
  My journey into digital marketing started with a <strong>Computer Science</strong> background, giving me a strong understanding of how websites are built and how search engines interact with them. I enjoy combining technical knowledge with creative problem-solving to improve website performance, create valuable content, and build digital experiences that are both user-friendly and search engine optimized.
</p>

						<Button variation="primary">
							<Link href="/about">Learn More</Link>
						</Button>
					</div>

				</div>
			</Section>

			{/* PROJECTS */}
			<Section>
				<div className="relative md:h-screen w-screen flex justify-center items-center overflow-hidden">

					<div className="z-0 md:absolute top-1/4 md:right-[10%]">
						<div className="bg-slate-300 h-[400px] md:h-[600px] w-[80vw] md:w-[30vw] grayscale hover:grayscale-0">
							<Image
								src={ProjectAll}
								layout="fill"
								alt="Projects"
								placeholder="blur"
								className="object-cover"
							/>
						</div>
					</div>

					<div className="z-10 absolute md:left-[10%] top-[60%] md:top-1/3 px-10 max-w-xl">

<h1 className="text-black text-5xl md:text-6xl lg:text-7xl font-bold whitespace-nowrap">
	My Projects
</h1>

						<Hr />

<p className="title text-xl mt-5 text-gray-500 leading-[1.8rem] mb-5">
 I&apos;ve worked on SEO and digital marketing projects involving <strong>keyword research</strong>, <strong>on-page optimization</strong>, <strong>technical SEO</strong>, <strong>content strategy</strong>, <strong>Google Ads</strong> campaigns, and <strong>website development</strong>. From building websites to optimizing them for better search visibility and performance, I enjoy creating digital experiences that are both user-friendly and search engine optimized.
</p>

						<Button variation="primary">
							<Link href="/projects">Learn More</Link>
						</Button>
					</div>

				</div>
			</Section>

			{/* CONTACT */}
			<Section>
				<div
					id="contact"
					className="relative md:h-screen w-screen flex justify-center items-center overflow-hidden">

					<div className="z-0 md:absolute top-1/4 md:right-[10%]">
						<div className="bg-slate-300 h-[400px] md:h-[600px] w-[80vw] md:w-[30vw] grayscale hover:grayscale-0">
							<Image
								src={Setup}
								layout="fill"
								alt="Contact"
								placeholder="blur"
								className="object-cover"
							/>
						</div>
					</div>

					<div className="z-10 absolute md:left-[10%] top-[55%] md:top-1/3 px-10 max-w-xl flex flex-col items-start">

<h1 className="text-black text-5xl md:text-6xl lg:text-7xl font-bold whitespace-nowrap">
	Get in Touch
</h1>

						<Hr />

<p className="title text-lg md:text-xl mt-5 text-gray-500 leading-[1.8rem]">
  Looking to improve your website&apos;s SEO, build a modern website, or grow your online presence? Let&apos;s connect and bring your ideas to life.

</p>

						<p className="text-sm md:text-base text-gray-400 mb-8">
							
							Available for Freelance | Full-Time Roles | Remote Work
						</p>

						<div className="flex items-center gap-4 flex-wrap">

							<a
								href="mailto:pinnapuramjyothi@gmail.com"
								className="flex justify-center items-center bg-gray-700 w-14 h-14 rounded-full text-white hover:bg-gray-400 transition-all duration-300">
								<FontAwesomeIcon icon={faEnvelope} className="text-xl" />
							</a>

							<a
								href="https://wa.me/9182475916?text=Hi%20Jyothi%20I%20am%20interested%20in%20your%20SEO%20profile"
								target="_blank"
								rel="noopener noreferrer"
								className="flex justify-center items-center bg-gray-700 w-14 h-14 rounded-full text-white hover:bg-gray-400 transition-all duration-300">
								<FontAwesomeIcon icon={faPhone} className="text-xl" />
							</a>

							<a
								href="https://www.linkedin.com/in/jyothipinnapuram"
								target="_blank"
								rel="noopener noreferrer"
								className="flex justify-center items-center bg-gray-700 w-14 h-14 rounded-full text-white hover:bg-gray-400 transition-all duration-300">
								<FontAwesomeIcon icon={faLinkedin} className="text-xl" />
							</a>

						</div>

					</div>
				</div>
			</Section>

		</FullPageWrapper>
	);
};

export default MyPage;