import { ServiceInfoProvider } from "Components/entities/serviceInfo/useServiceInfoContext";
import dynamic from "next/dynamic";
const ClientSidePrivacyPolicy = dynamic(
	() => import("Components/entities/serviceInfo/privacyPolicy/PrivacyPolicy"),
	{ ssr: false }
);

function PrivacyPolicyPage() {
	return <ClientSidePrivacyPolicy />;
}

export default PrivacyPolicyPage;
