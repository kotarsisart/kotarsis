"use client";

import { useSyncExternalStore } from "react";

import CubePage from "./cube/engine/CubePage";
import MainPage from "./main/MainPage";

import {
  getScreen,
  getServerScreen,
  setScreen,
  subscribe,
} from "../data/screenStore";

export default function OpinionPage() {
  const screen = useSyncExternalStore(
    subscribe,
    getScreen,
    getServerScreen
  );

  if (screen === "cube") {
    return (
      <CubePage
        onFinish={() => setScreen("outro")}
      />
    );
  }

  return (
    <MainPage
      screen={screen}
      onStart={() => setScreen("cube")}
      onRestart={() => setScreen("cube")}
    />
  );
}
