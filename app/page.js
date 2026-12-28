import Clouds from "./_components/Clouds";
import Home from "./_components/Home";
import RainLayer from "./_components/RainLayer";
import Wave from "./_components/Wave";

export default function Page() {
  return (
    <div className="w-full overflow-hidden">
      <div className="relative pt-12 lg:pt-20">
        <RainLayer />
        <Clouds />
        <Home />
      </div>

      <Wave />
    </div>
  );
}
