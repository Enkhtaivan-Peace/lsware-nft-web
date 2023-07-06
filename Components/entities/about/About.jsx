import Title from "Components/ui/typography/Title";
import AboutTab from "./aboutTab/AboutTab";
import Container from "Components/ui/containers/Container";

function AboutUs() {
    
  return (
    <Container>
        <div className="flex flex-col justify-center font-noto pt-[50px] text-center">
            <Title title="소개" />
            <AboutTab />
        </div>
    </Container>
  );
}
export default AboutUs