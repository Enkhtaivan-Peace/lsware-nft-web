const Container = ({ children, fluid }) => {
	return (
		<div
			className={`${
				fluid ? "w-full" : "container"
			} mx-auto overflow-hidden max-w-screen`}>
			{children}
		</div>
	);
};

export default Container;
