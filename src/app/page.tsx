import { isMockMode } from "@/lib/config";

export default function HomePage() {
  const mockMode = isMockMode();

  return (
    <main className="scaffold-main">
      <h1 className="scaffold-title">Kaam Sahayak</h1>
      <span className="scaffold-badge">
        {mockMode ? "Mock Mode ON (No live Sarvam calls)" : "Live Mode"}
      </span>
      <p className="scaffold-note">
        Step 2 scaffold is ready. Screens and bundled local fonts will be added
        in Step 3 after review.
      </p>
    </main>
  );
}
