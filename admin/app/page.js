import Dashboard from "@/Components/page/Dashboard";
import DashWrapper from "@/Components/Wrappers/DashWrapper";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <DashWrapper>
        <Dashboard />
      </DashWrapper>
    </div>
  );
}
