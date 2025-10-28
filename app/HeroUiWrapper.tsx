"use client";
import { HeroUIProvider } from "@heroui/react";
import React from "react";

export default function HeroUiWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return <HeroUIProvider>{children}</HeroUIProvider>;
}
