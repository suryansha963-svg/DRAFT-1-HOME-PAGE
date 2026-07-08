import HomePage from './pages/HomePage';
import SplashCursor from './components/SplashCursor';

export default function App() {
  return (
    <>
      {/* Dynamic fluid trail cursor effect */}
      <SplashCursor 
        SIM_RESOLUTION={128}
        DYE_RESOLUTION={1024}
        DENSITY_DISSIPATION={2.5}
        VELOCITY_DISSIPATION={1.8}
        CURL={4}
        SPLAT_RADIUS={0.25}
        SPLAT_FORCE={7000}
      />
      <HomePage />
    </>
  );
}
