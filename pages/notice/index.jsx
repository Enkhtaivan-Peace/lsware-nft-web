import React from "react";
import useFAQpageTranslation from "locale/useFAQpageTranslation";
import dynamic from "next/dynamic";
import { NoticeProvider } from "Components/entities/notice/useNoticeContect";
import ProtectedPage from "Components/entities/user/auth/ProtectedRoute";
const NoticePage = dynamic(() => import("Components/entities/notice/notice"), {
	ssr: false
});

export default function Notice() {
	const { tab1Title } = useFAQpageTranslation();

	return (
		<>
			<NoticeProvider>
				<NoticePage />
			</NoticeProvider>
		</>
	);
}
