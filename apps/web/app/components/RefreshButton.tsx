"use client";
import cn from "classnames";

import { RefreshCw } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchPlanetaryPositions } from "../store/slices/planetsSlice";

export default function RefreshButton() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.planets.status);
  const isLoading = status === "loading";

  return (
    <button
      type="button"
      className="bg-blue-700 w-12 sm:w-32 h-12 shrink-0 rounded-lg cursor-pointer transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed enabled:hover:bg-blue-500"
      disabled={isLoading}
      aria-label="Refresh planetary positions"
      onClick={() => dispatch(fetchPlanetaryPositions())}
    >
      <RefreshCw
        className={cn("size-5", {
          "animate-spin": isLoading,
        })}
      />
      <span className="hidden sm:inline">Refresh</span>
    </button>
  );
}
