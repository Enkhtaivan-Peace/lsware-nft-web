import dynamic from "next/dynamic";
const ProtectedPage = dynamic(() => import("Components/entities/user/auth/ProtectedRoute"), { ssr: false })
import Seo from "common/seo/Seo";
import Container from "Components/ui/containers/Container";
const ClientSideUguide = dynamic(() => import("Components/entities/uguide/Uguide"), { ssr: false })
export default function Notice() {
  return (
    <>
      <Seo/>
      {/* <ProtectedPage> */}
          <ClientSideUguide />
      {/* </ProtectedPage> */}
    </>
  );
}
