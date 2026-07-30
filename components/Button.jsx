const Button = ({ children, variation, className = "", ...props }) => (
	<button
		{...props}
		className={`title inline-flex items-center justify-center mr-3 rounded-2xl px-8 py-2 shadow-md transition-all duration-300 ease-in-out border-2 font-medium whitespace-nowrap ${
			variation === "primary"
				? "bg-gray-700 border-gray-700 text-gray-100 hover:bg-transparent hover:text-gray-700"
				: "bg-transparent border-gray-700 text-gray-700 hover:bg-gray-700 hover:text-gray-100"
		} ${className}`}>
		{children}
	</button>
);

export default Button;