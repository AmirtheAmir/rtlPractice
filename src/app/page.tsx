import CenteredTemplate from "@/components/templates/CenteredTemplate";
import Heading from "@/components/atoms/Heading";
import CarSearch from "@/components/organisms/CarSearch";

export default function Home() {
  return (
    <CenteredTemplate>
      <Heading>Car Search</Heading>
      <CarSearch />
    </CenteredTemplate>
  );
}
