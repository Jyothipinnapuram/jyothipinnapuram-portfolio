import { motion } from "framer-motion";
import PropTypes from "prop-types";

export default function Hr({ variant }) {
	return (
		<>
			{variant === "long" ? (
				<div className="flex flex-col items-start my-4">
					<motion.div
						className="bg-gray-700 w-28 h-1 rounded-full mb-2"
						initial={{
							opacity: 0,
							x: -80,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							delay: 0.2,
							type: "spring",
							stiffness: 80,
						}}
					/>

					<motion.div
						className="bg-gray-400 w-20 h-1 rounded-full"
						initial={{
							opacity: 0,
							x: 80,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							delay: 0.35,
							type: "spring",
							stiffness: 80,
						}}
					/>
				</div>
			) : (
				<div className="flex flex-col items-center my-4">
					<motion.div
						className="bg-gray-700 w-20 h-1 rounded-full mb-2"
						initial={{
							opacity: 0,
							x: -50,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							delay: 0.2,
							type: "spring",
							stiffness: 80,
						}}
					/>

					<motion.div
						className="bg-gray-400 w-14 h-1 rounded-full"
						initial={{
							opacity: 0,
							x: 50,
						}}
						whileInView={{
							opacity: 1,
							x: 0,
						}}
						transition={{
							delay: 0.35,
							type: "spring",
							stiffness: 80,
						}}
					/>
				</div>
			)}
		</>
	);
}

Hr.propTypes = {
	variant: PropTypes.oneOf(["short", "long"]),
};

Hr.defaultProps = {
	variant: "short",
};