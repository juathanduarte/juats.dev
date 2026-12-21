import ThreeCanvas from "./ThreeCanvas";

const loadWaveField = () => import("../../three/waveField");

const WaveDivider = () => (
  <div
    aria-hidden="true"
    className="relative h-36 sm:h-44 bg-canvas border-y border-line overflow-hidden"
  >
    <ThreeCanvas
      load={loadWaveField}
      options={undefined}
      className="absolute inset-0"
      maxDpr={1.5}
    />
  </div>
);

export default WaveDivider;
