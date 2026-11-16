// Paths follow the existing 64px grid. Keeping the effect inside the grid
// preserves its mask and scroll parallax, including on narrow screens.
export function HeroGrid() {
  const routes = [
    'M0 192 H192 V320 H448 V448 H704',
    'M64 704 V512 H320 V384 H576 V192',
    'M384 0 V128 H640 V256 H896 V384',
    'M1280 128 H1024 V320 H768 V512 H512',
    'M1536 576 H1216 V448 H960 V640 H704',
    'M128 64 V256 H256 V448 H64 V640',
    'M0 384 H128 V192 H384 V320 H640',
    'M256 768 V576 H64 V448 H320 V256',
    'M448 64 V192 H704 V384 H960 V576',
    'M1408 256 H1152 V448 H896 V640 H640',
    'M1536 704 H1344 V512 H1088 V320 H832',
    'M192 0 V128 H64 V320 H256 V576',
    'M0 576 H192 V448 H384 V256 H640',
    'M320 0 V192 H128 V384 H448 V640',
    'M512 704 V512 H704 V320 H960 V128',
    'M1472 64 H1216 V256 H1024 V448 H768',
    'M1536 384 H1280 V576 H1088 V704 H832',
    'M64 128 H320 V64 H576 V256 H832',
  ];

  return <div className="hero-grid">
    <svg className="hero-grid-pulses" width="100%" height="100%" aria-hidden="true" focusable="false">
      {routes.map((d, index) => <path key={d} d={d} pathLength={1000} className={`grid-pulse grid-pulse-${index + 1}`}/>)}
    </svg>
  </div>;
}
