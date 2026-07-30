"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
	faHome,
	faUser,
	faFolderOpen,
	faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

import { useFullPage } from "@/components/FullPage";

const Sidebar = () => {
	const { moveTo, activeIndex } = useFullPage();

	const handleMoveToSection = (index) => {
		moveTo(index);
	};

	const menuItems = [
		{
			icon: faHome,
			label: "Home",
			index: 0,
		},
		{
			icon: faUser,
			label: "About",
			index: 1,
		},
		{
			icon: faFolderOpen,
			label: "Projects",
			index: 2,
		},
		{
			icon: faEnvelope,
			label: "Contact",
			index: 3,
		},
	];

	return (
		<div className="hidden md:flex fixed left-5 top-1/2 -translate-y-1/2 z-40">
			<div className="bg-white/80 backdrop-blur-md shadow-xl border border-gray-200 rounded-3xl px-3 py-5">
				<ul className="flex flex-col gap-4">
					{menuItems.map((item, index) => {
						const isActive = activeIndex === item.index;

						return (
							<li key={index}>
								<button
									onClick={() =>
										handleMoveToSection(item.index)
									}
									title={item.label}
									className={`w-12 h-12 rounded-2xl flex justify-center items-center transition-all duration-300 group ${
										isActive
											? "bg-gray-700 text-white shadow-md scale-110"
											: "text-gray-600 hover:bg-gray-100 hover:text-black"
									}`}>
									<FontAwesomeIcon
										icon={item.icon}
										className="text-lg"
									/>
								</button>
							</li>
						);
					})}
				</ul>
			</div>
		</div>
	);
};

export default Sidebar;