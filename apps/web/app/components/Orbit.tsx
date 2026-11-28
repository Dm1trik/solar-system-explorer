type Props = {
  radius: number;
};

export default function Orbit({ radius }: Props) {
  return (
    <div
      className="rounded-full border border-slate-500/70 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      style={{
        width: radius * 2,
        height: radius * 2,
      }}
      aria-hidden="true"
    ></div>
  );
}
