import { Orbit } from "lucide-react";

type Props = {
  size: "sm" | "lg";
};

export default function Logo({ size }: Props) {
  return (
    <div className="flex gap-4 items-center">
      <Orbit
        className={`${size === "lg" ? "size-9" : "size-7"} text-blue-400`}
      />
      {size === "lg" ? (
        <h1 className="text-2xl font-bold">Solar System Explorer</h1>
      ) : (
        <p className="text-sm font-bold">Solar System Explorer</p>
      )}
    </div>
  );
}
