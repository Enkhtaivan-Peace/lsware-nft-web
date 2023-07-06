export default function EditRow({ title, children, bordert }) {
	return (
		<div className="flex border-b border-[#232323] py-[15px]">
			<div className="flex items-center w-[210px]">
				<p className="font-[400] text-[16px] text-[#B0B0B0]">{title}</p>
			</div>
			<div
				className={`w-full flex items-center`}>
				<div className="flex items-center flex-wrap font-regular">
					{children}
				</div>
			</div>
		</div>
	);
}
