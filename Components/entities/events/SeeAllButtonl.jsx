import useArtworkTranslation from "locale/useArtworkTranslation";
import React from "react";

const SeeMore = (props) => {
	const { onClick } = props;
	const { SeeMoreI18 } = useArtworkTranslation();
	return (
		<button
			onClick={onClick}
			className={`w-full text-[18px] flex justify-center items-center ${
				props.load ? " cursor-wait " : "cursor-pointer"
			} p-4 border border-[#ABABAB] text-[#ABABAB] lg:mt-[50px] mt-[30px]`}
			{...props}>
			{SeeMoreI18}
		</button>
	);
};

export default SeeMore;
