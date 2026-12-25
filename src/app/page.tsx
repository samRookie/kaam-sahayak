import { isMockMode } from "@/lib/config";
import { KaamSahayakApp } from "@/components/KaamSahayakApp";

export default function HomePage() {
  return <KaamSahayakApp mockMode={isMockMode()} />;
}
