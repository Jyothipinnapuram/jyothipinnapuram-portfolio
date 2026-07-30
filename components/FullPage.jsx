"use client";

import {
	createContext,
	useContext,
	useRef,
	useState,
	useEffect,
	useCallback,
} from "react";

const FullPageContext = createContext(null);

export function useFullPage() {
	const ctx = useContext(FullPageContext);
	if (!ctx) {
		throw new Error("useFullPage must be used within a FullPageProvider");
	}
	return ctx;
}

/**
 * Provides scroll-snap "page section" navigation state and controls.
 * Wraps the whole route; children include the Sidebar (which calls
 * moveTo/activeIndex) and the FullPageWrapper (the scrollable container).
 */
export function FullPageProvider({ children, anchors = [] }) {
	const [activeIndex, setActiveIndex] = useState(0);
	const containerRef = useRef(null);

	const registerContainer = useCallback((el) => {
		containerRef.current = el;
	}, []);

	const getSections = useCallback(() => {
		const container = containerRef.current;
		if (!container) return [];
		return Array.from(container.children).filter(
			(el) => el.dataset && el.dataset.fullpageSection === "true"
		);
	}, []);

	const moveTo = useCallback(
		(index) => {
			const sections = getSections();
			const target = sections[index];
			if (!target) return;

			target.scrollIntoView({ behavior: "smooth", block: "start" });
			setActiveIndex(index);

			if (typeof window !== "undefined" && anchors[index]) {
				window.history.replaceState(null, "", `#${anchors[index]}`);
			}
		},
		[anchors, getSections]
	);

	// On first load, jump to a section matching the URL hash, if any.
	useEffect(() => {
		if (typeof window === "undefined") return;
		const hash = window.location.hash.replace("#", "");
		if (!hash) return;
		const idx = anchors.indexOf(hash);
		if (idx > 0) {
			// Wait a tick for layout to settle before jumping.
			const timer = setTimeout(() => moveTo(idx), 50);
			return () => clearTimeout(timer);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	const value = {
		activeIndex,
		moveTo,
		registerContainer,
		setActiveIndex,
	};

	return (
		<FullPageContext.Provider value={value}>
			{children}
		</FullPageContext.Provider>
	);
}

/**
 * The scrollable container. Tracks which child Section is in view
 * and keeps activeIndex in sync (drives the Sidebar highlight).
 */
export function FullPageWrapper({ children }) {
	const { registerContainer, setActiveIndex } = useFullPage();
	const wrapperRef = useRef(null);

	useEffect(() => {
		registerContainer(wrapperRef.current);
	}, [registerContainer]);

	useEffect(() => {
		const container = wrapperRef.current;
		if (!container) return;

		const sections = Array.from(container.children).filter(
			(el) => el.dataset && el.dataset.fullpageSection === "true"
		);

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
						const idx = sections.indexOf(entry.target);
						if (idx !== -1) setActiveIndex(idx);
					}
				});
			},
			{ root: container, threshold: 0.5 }
		);

		sections.forEach((section) => observer.observe(section));
		return () => observer.disconnect();
	}, [setActiveIndex]);

	return (
		<div
			ref={wrapperRef}
			className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">
			{children}
		</div>
	);
}

/** A single full-viewport, scroll-snapped section. */
export function Section({ children }) {
	return (
		<section
			data-fullpage-section="true"
			className="h-screen w-full snap-start snap-always overflow-hidden">
			{children}
		</section>
	);
}
