import NoiseOverlay from "./NoiseOverlay";
import ScrollProgress from "./ScrollProgress";
import NavigationDock from "./NavigationDock";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ScrollProgress />
      <NavigationDock />
      <main id="main-content" className="relative">
        {children}
      </main>
      <NoiseOverlay />
    </>
  );
}
