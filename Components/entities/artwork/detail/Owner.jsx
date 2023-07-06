import Image from "next/image";
import Link from "next/link";
import def from "public/def_pro.png";

export default function Owning(props) {
	const { src, id, userName, userStatus } = props;

	return (
		<div className="flex items-center gap-3 w-full lg:w-auto">
			<div
				className={`userBtn ${
					src ? "relative" : "flex items-end justify-center"
				}`}>
				<Image
					width={48}
					height={48}
					priority
					src={src ? src : def}
					unoptimized
					alt=""
					objectFit={src && "cover"}
					layout={src && "fill"}
				/>
			</div>
			<div className="flex flex-col gap-2 font-open">
				<p className="text-[#DDDDDD] font-[400] text-[14px] tracking-[0px] ">
					{userStatus}
				</p>
				<Link href={`/artist/${id}`}>
					<a className="font-bold text-[16px] leading-[14px] text-[#DDDDDD]">
						{userName}
					</a>
				</Link>
			</div>
		</div>
	);
}
