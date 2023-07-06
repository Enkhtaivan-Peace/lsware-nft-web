import React from "react";

function PopupHeader({ text }) {
	return (
		<div className="flex items-center justify-between">
			<h1 className="font-[500] text-[#fff] text-[22px]">{text}</h1>
			{/* <button className="w-[20px] h-[20px]" onClick={hideAllModals}>
        <Image src={closeIco} alt="close" />
  </button>*/}
		</div>
	);
}

export default PopupHeader;
