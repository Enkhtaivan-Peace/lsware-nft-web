import { BsCheckLg } from "react-icons/bs";
const Checkbox = ({ id, checked, onChange, onClick, isRadio, name, value }) => {
	return (
		<div className="checkbox cursor-pointer">
			<input
				hidden
				type={`${isRadio ? "radio" : "checkbox"}`}
				name={name}
				id={id}
				onClick={onClick}
				checked={checked}
				onChange={onChange}
				value={value}
			/>
			<label htmlFor={id}>
				{checked ? (
					<BsCheckLg
						style={{
							color: "#C2C2C2",
							border: "1px solid #C2C2C2",
							padding: "2px",
							width: "15px",
							height: "15px",
							borderRadius: "3px",
							cursor: "pointer"
						}}
					/>
				) : (
					<div
						className={`w-[17px] h-[17px] border border-[#C2C2C2] overflow-hidden flex justify-center items-center cursor-pointer rounded-[3px]`}></div>
				)}
			</label>
		</div>
	);
};
export default Checkbox;
