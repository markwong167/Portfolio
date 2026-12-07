"use client";

import React from "react";
import { PortfolioSection } from "./PortfolioSection";
import * as sectionData from "../../assets/sectionData/sectionData";
import { useIsMobile } from "../../hooks/use-mobile";
import { CallToAction } from "./CallToAction";
import { JosekiOpening } from "../Joseki/JosekiOpening";

export const PortfolioPage = () => {
  const isMobile = useIsMobile();
  return (
    <div className="flex w-full flex-col items-center gap-6 mb-6">
      <div className="w-full max-w-[1400px] px-1 lg:px-6">
        <JosekiOpening />
      </div>
      <div
        className={`gap-6 flex flex-col ${
          isMobile === "M" ? "w-11/12" : "w-7/12"
        }`}
      >
        <PortfolioSection data={sectionData.greenParty} layout="picLeft" />
        <PortfolioSection data={sectionData.usChess} layout="picRight" />
        <PortfolioSection data={sectionData.leago} layout="picLeft" />
        <PortfolioSection data={sectionData.builderLynx} layout="picRight" />
        <PortfolioSection data={sectionData.aiFounded} layout="picLeft" />
        <CallToAction isMobile={isMobile} />
      </div>
    </div>
  );
};
