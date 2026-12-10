"use client";

import { Suspense } from "react";

import AppLayout from "../components/AppLayout/AppLayout";
import Facts from "../components/Facts/Facts";
import Hero from "../components/Hero/Hero";

export default function LocalePage() {
  return (
    <AppLayout>
      <Suspense fallback={null}>
        <Hero />
        <Facts />
      </Suspense>
    </AppLayout>
  );
}
