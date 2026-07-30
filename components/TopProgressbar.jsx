"use client";

import { useEffect } from "react";
import Router from "next/router";
import NProgress from "nprogress";
import "nprogress/nprogress.css";

let timer;
let activeRequests = 0;

NProgress.configure({
	showSpinner: false,
	trickleSpeed: 120,
	minimum: 0.15,
});

export default function TopProgressbar() {
	useEffect(() => {
		const startLoading = () => {
			timer = setTimeout(() => {
				NProgress.start();
			}, 100);
		};

		const stopLoading = () => {
			clearTimeout(timer);
			NProgress.done();
		};

		const routeChangeStart = () => {
			startLoading();
		};

		const routeChangeComplete = () => {
			stopLoading();
		};

		const routeChangeError = () => {
			stopLoading();
		};

		Router.events.on("routeChangeStart", routeChangeStart);
		Router.events.on("routeChangeComplete", routeChangeComplete);
		Router.events.on("routeChangeError", routeChangeError);

		const originalFetch = window.fetch;

		window.fetch = async (...args) => {
			if (activeRequests === 0) {
				startLoading();
			}

			activeRequests++;

			try {
				const response = await originalFetch(...args);
				return response;
			} catch (error) {
				throw error;
			} finally {
				activeRequests--;

				if (activeRequests === 0) {
					stopLoading();
				}
			}
		};

		return () => {
			Router.events.off(
				"routeChangeStart",
				routeChangeStart
			);
			Router.events.off(
				"routeChangeComplete",
				routeChangeComplete
			);
			Router.events.off(
				"routeChangeError",
				routeChangeError
			);

			window.fetch = originalFetch;
		};
	}, []);

	return null;
}