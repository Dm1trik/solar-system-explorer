"use client";

import { useState, type ReactNode } from "react";
import { Provider } from "react-redux";
import { makeStore } from "./store";

type Props = {
  children: ReactNode;
};

export default function StoreProvider({ children }: Props) {
  const [store] = useState(makeStore);

  return <Provider store={store}>{children}</Provider>;
}
