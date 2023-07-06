export default function EditRowForChainInfo({ title, children, bordert }) {
	return (
		<div className="flex border-b border-[#232323]">
			<div className="flex items-center w-[210px] h-[50px] bg-[#2F2E39] custom-row-header">
				<p className="font-[400] text-[16px] text-[#DDD]">{title}</p>
			</div>
			<div
				className={`w-full flex items-center`}>
				<div className={`flex items-center flex-wrap font-regular h-[50px] custom-row-value ${bordert ? "custom-row-value-1": ""} `}>
					{children}
				</div>
			</div>
		</div>
	);
}
