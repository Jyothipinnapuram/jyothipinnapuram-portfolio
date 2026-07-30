// components/Intelliticks.js
"use client";

import { useEffect } from "react";

// Personal WhatsApp Contact Widget (Replaces Old Intelliticks Account)
const Chat = () => {
	useEffect(() => {
		const link = document.createElement("a");

		link.href =
			"https://wa.me/9182475916?text=Hi%20Jyothi,%20I%20visited%20your%20portfolio%20and%20wanted%20to%20connect.";
		link.target = "_blank";
		link.rel = "noopener noreferrer";
		link.innerHTML = "💬";
		link.title = "Chat on WhatsApp";

		link.style.position = "fixed";
		link.style.bottom = "25px";
		link.style.right = "25px";
		link.style.width = "60px";
		link.style.height = "60px";
		link.style.borderRadius = "50%";
		link.style.backgroundColor = "#25D366";
		link.style.color = "#ffffff";
		link.style.fontSize = "30px";
		link.style.display = "flex";
		link.style.justifyContent = "center";
		link.style.alignItems = "center";
		link.style.textDecoration = "none";
		link.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
		link.style.zIndex = "9999";
		link.style.transition = "0.3s ease";

		link.onmouseenter = () => {
			link.style.transform = "scale(1.08)";
		};

		link.onmouseleave = () => {
			link.style.transform = "scale(1)";
		};

		document.body.appendChild(link);

		return () => {
			document.body.removeChild(link);
		};
	}, []);

	return null;
};

export default Chat;