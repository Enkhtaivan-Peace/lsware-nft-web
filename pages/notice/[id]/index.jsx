import React from "react";
import useFAQpageTranslation from "locale/useFAQpageTranslation";
import dynamic from "next/dynamic";
import { NoticeProvider } from "Components/entities/notice/useNoticeContect";
const NoticeDetailPage = dynamic(
	() => import("Components/entities/notice/noticeDetail/index"),
	{
		ssr: false
	}
);

export default function NoticeDetail() {
	const { tab1Title } = useFAQpageTranslation();

	return (
		<>
			<NoticeProvider>
				<NoticeDetailPage />
			</NoticeProvider>
		</>
	);
}
