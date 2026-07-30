"use client";

import Sidebar from "@/components/Sidebar";
import { FullPageProvider } from "@/components/FullPage";

export default function RootLayout({ children }) {
	return (
		<FullPageProvider anchors={["home", "about", "projects", "contact"]}>
			<Sidebar />
			{children}
		</FullPageProvider>
	);
}