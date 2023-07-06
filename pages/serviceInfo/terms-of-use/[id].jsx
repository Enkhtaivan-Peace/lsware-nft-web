import { ServiceInfoProvider } from "Components/entities/serviceInfo/useServiceInfoContext";
import React from "react";
import dynamic from "next/dynamic";
const ClientSideTermsOfUseDetail = dynamic(
	() => import("Components/entities/serviceInfo/terms/TermsOfUseDetail"),
	{ ssr: false }
);
function TermsOfUseDetail() {
	return <ClientSideTermsOfUseDetail />;
}

export default TermsOfUseDetail;
