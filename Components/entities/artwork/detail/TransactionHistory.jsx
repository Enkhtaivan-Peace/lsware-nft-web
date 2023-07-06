import useArtworkTranslation from "locale/useArtworkTranslation";
import Link from "next/link";
import React from "react";
import useArtDetail from "./useArtDetail";
import { MdOutlineImageNotSupported } from "react-icons/md";
import { IoTimeOutline } from "react-icons/io5";
import useCurrency from "common/metamask/useCurrency";
import { useRouter } from "next/router";

function TransactionHistory(props) {
	const { isEvent } = props;
	const { ownershipTransactionsI18, noContentI18 } = useArtworkTranslation();
	const { pathname } = useRouter();
	const { artDetail } = useArtDetail();
	const { toEthers } = useCurrency();
	return (
		<div className="w-full rounded-[5px] bg-[#252525] overflow-hidden">
			{!isEvent && (
				<div className="p-[30px]">
					<h1 className="artwork-title">{ownershipTransactionsI18}</h1>
				</div>
			)}
			<div className="p-[30px] pt-0 w-full">
				<table className="w-full h-auto overflow-auto">
					<thead className="w-full bg-[#2F2E39]">
						<tr>
							<th className="transaction-th">Event</th>
							<th className="transaction-th">Price</th>
							<th className="transaction-th">From</th>
							<th className="transaction-th">To</th>
							<th className="transaction-th">Date</th>
						</tr>
					</thead>
					<tbody className="text-center">
						{artDetail?.ownershipLogs.length > 0 ? (
							artDetail?.ownershipLogs.map((log, idx) => (
								<tr key={"log-" + idx}>
									<td className="transaction-td">{log.event}</td>
									<td className="transaction-td">
										{toEthers(log.price)} {log.currency}
									</td>
									<td className="transaction-td underline">
										<Link href={"/artist/" + log.sellerId}>
											<a>{log.sellerName}</a>
										</Link>
									</td>
									<td className="transaction-td underline">
										<Link href={"/artist/" + log.buyerId}>
											<a>{log.buyerName}</a>
										</Link>
									</td>
									<td className="transaction-td">{log.createdDate}</td>
								</tr>
							))
						) : (
							<td colSpan={5}>
								<div className="w-full h-64 flex flex-col items-center justify-center">
									<MdOutlineImageNotSupported className="text-8xl text-[#666]" />
									<h1 className="font-[500]">{noContentI18}</h1>
								</div>
							</td>
						)}
					</tbody>
				</table>
			</div>
		</div>
	);
}

export default TransactionHistory;
