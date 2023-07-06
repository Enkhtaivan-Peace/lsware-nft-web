import { ServiceInfoProvider } from "Components/entities/serviceInfo/useServiceInfoContext";
import React from "react";
import dynamic from "next/dynamic";
const ClientPrivacyPolicyDetail = dynamic(
	() =>
		import("Components/entities/serviceInfo/privacyPolicy/PrivacyPolicyDetail"),
	{ ssr: false }
);
function PrivacyPolicyDetailPage() {
	return <ClientPrivacyPolicyDetail />;
}

export default PrivacyPolicyDetailPage;
