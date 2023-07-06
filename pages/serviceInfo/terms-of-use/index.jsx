import { ServiceInfoProvider } from "Components/entities/serviceInfo/useServiceInfoContext";
import dynamic from "next/dynamic";
const ClientSideTermsOfUse = dynamic(() =>
	import("Components/entities/serviceInfo/terms/TermsOfUse")
);

function TermsOfUse() {
	return <ClientSideTermsOfUse />;
}

export default TermsOfUse;
