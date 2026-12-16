"use client";

import { useSyncExternalStore } from "react";

import CrashFlow from "../components/crash/CrashFlow";
import HomePage from "../components/home/HomePage";

import {
  getScreen,
  getServerScreen,
  setScreen,
  subscribe,
} from "../data/screenStore";

export default function RedactedPage() {
  const screen = useSyncExternalStore(
    subscribe,
    getScreen,
    getServerScreen
  );

  if (screen === "home") {
    return (
      <HomePage
        onRestart={() => setScreen("crash")}
      />
    );
  }

  return (
    <CrashFlow
      onFinish={() => setScreen("home")}
    />
  );
}
