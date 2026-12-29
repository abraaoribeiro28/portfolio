export function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-20">
      <div
        data-reveal="backdrop"
        data-depth="28"
        data-scroll="ring"
        className="absolute -top-40 left-[24%] size-96 rounded-full border-[5rem] border-white/8"
      />
      <div
        data-reveal="backdrop"
        data-depth="16"
        data-scroll="disc"
        className="absolute top-[52%] left-[18%] size-[30rem] rounded-full bg-amber-300/15"
      />
    </div>
  );
}
