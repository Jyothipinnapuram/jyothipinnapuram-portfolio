"use client";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const NavItems = ({ isNavOpen, setIsNavOpen }) => {
	const [isMobile, setIsMobile] = useState(false);

	useEffect(() => {
		const updateScreenWidth = () => {
			setIsMobile(window.innerWidth <= 768);
		};

		updateScreenWidth();
		window.addEventListener("resize", updateScreenWidth);

		return () => {
			window.removeEventListener("resize", updateScreenWidth);
		};
	}, []);

	const handleItemClick = () => {
		setIsNavOpen(false);
	};

	const navVariant = {
		open: {
			clipPath: isMobile
				? "circle(1800px at calc(100% - 35px) 35px)"
				: "circle(2500px at calc(100% - 45px) 40px)",
			transition: {
				type: "spring",
				stiffness: 120,
				damping: 18,
			},
		},
		closed: {
			clipPath: isMobile
				? "circle(0px at calc(100% - 35px) 35px)"
				: "circle(0px at calc(100% - 45px) 40px)",
			transition: {
				delay: 0.2,
				type: "spring",
				stiffness: 180,
				damping: 22,
			},
		},
	};

	const itemVariants = {
		open: (custom) => ({
			opacity: 1,
			y: 0,
			transition: {
				delay: custom,
				type: "spring",
				stiffness: 100,
			},
		}),
		closed: {
			opacity: 0,
			y: 30,
		},
	};

	return (
		<motion.div
			className="fixed top-0 left-0 z-[45] w-full h-screen overflow-hidden"
			variants={navVariant}
			animate={isNavOpen ? "open" : "closed"}
			initial={false}>
			<div className="w-full h-full bg-gray-900/95 backdrop-blur-md flex justify-center items-center">
				<div className="flex flex-col items-center space-y-8">

					<motion.h1
						className="text-5xl md:text-6xl font-bold text-white mb-4"
						variants={itemVariants}
						animate={isNavOpen ? "open" : "closed"}
						custom={0}>
						Menu
					</motion.h1>

					{[
						{ name: "Home", href: "/#home" },
						{ name: "About", href: "/about" },
						{ name: "Projects", href: "/projects" },
						{ name: "Contact", href: "/#contact" },
					].map((item, index) => (
						<Link key={index} href={item.href}>
							<motion.h2
								onClick={handleItemClick}
								className="text-2xl md:text-3xl font-medium text-white hover:text-gray-300 transition-all cursor-pointer"
								variants={itemVariants}
								animate={isNavOpen ? "open" : "closed"}
								custom={0.1 + index * 0.1}>
								{item.name}
							</motion.h2>
						</Link>
					))}
				</div>
			</div>
		</motion.div>
	);
};

const Navbar = () => {
	const navRef = useRef(null);
	const [isNavOpen, setIsNavOpen] = useState(false);

	const toggleNav = () => {
		setIsNavOpen(!isNavOpen);
	};

	return (
		<>
			<nav
				ref={navRef}
				className={`fixed top-0 left-0 w-full h-16 px-6 md:px-20 z-50 flex justify-between items-center transition-all duration-300 ${
					isNavOpen
						? "bg-gray-900/80 backdrop-blur-md"
						: "bg-white/60 backdrop-blur-md"
				}`}>
				
				{/* Logo */}
				<Link href="/">
					<h1
						className={`text-2xl font-semibold tracking-wide transition-all ${
							isNavOpen ? "text-white" : "text-black"
						}`}>
						Jyothi
					</h1>
				</Link>

				{/* Hamburger */}
				<button
					onClick={toggleNav}
					className="flex flex-col justify-center items-center space-y-2 group">
					<div
						className={`w-8 h-1 rounded-full transition-all duration-300 ${
							isNavOpen
								? "rotate-45 translate-y-[6px] bg-white"
								: "bg-black"
						}`}
					/>
					<div
						className={`w-8 h-1 rounded-full transition-all duration-300 ${
							isNavOpen
								? "-rotate-45 -translate-y-[6px] bg-white"
								: "bg-black"
						}`}
					/>
				</button>
			</nav>

			<NavItems
				isNavOpen={isNavOpen}
				setIsNavOpen={setIsNavOpen}
			/>
		</>
	);
};

export default Navbar;