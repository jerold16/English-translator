import HomePage from "@/Components/Page/HomePage";
import Image from "next/image";
import ProtectWrapper from "../Components/Wrappers/ProtectWrapper";

export default function Home() {
  return (
    <div>
      <ProtectWrapper>
        <HomePage />
      </ProtectWrapper>
    </div>
  );
}
