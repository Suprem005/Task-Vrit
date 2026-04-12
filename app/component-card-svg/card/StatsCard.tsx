import React, { useState } from "react";
import Typography from "@mui/material/Typography";
import { nohemi } from "@/app/font";
import ReactSVG from "@/app/component-card-svg/svg/ReactSvg";
import Image from "next/image";
import { StatsCardDataType } from "@/app/(ui-task)/task-1/ui-2/page";

interface StatsCardProps extends StatsCardDataType {
  isExpanded: boolean;
  onToggle: () => void;
}
const StatsCard = ({
  id,
  statsTitle,
  statsDescription,
  courseAmount,
  isExpanded,
  onToggle,
}: StatsCardProps) => {
  return (
    <div className="p-8 flex flex-row gap-5">
      {/* 1st card */}
      <div
        onClick={onToggle}
        className={`relative flex p-6 rounded-[32px] h-[461px] cursor-pointer transition-all duration-700 ease-in-out
          ${isExpanded ? "bg-[rgba(195,50,65,1)] w-[592px] flex-col items-end" : "bg-red-50 w-[280px]"}
          `}
      >
        {!isExpanded ? (
          // 1st card
          <div className=" absolute top-[41px]  left-[40px]  w-[200px] h-[380px] gap-[24px] flex flex-col items-center">
            <div className="flex flex-col  w-auto h-[218px] [writing-mode:vertical-rl] rotate-180 gap-[12px]">
              <h2
                className="text-[rgba(195,50,65,1)]"
                style={{
                  fontFamily: '"Outfit", sans-serif',
                  fontWeight: 700,
                  fontSize: "32px",
                  lineHeight: "1",
                  letterSpacing: "0em",
                  textAlign: "left",
                }}
              >
                {statsTitle}
              </h2>
              <p
                className="text-[rgba(195,50,65,1)]"
                style={{
                  fontFamily: "sans-serif",
                  fontWeight: 400,
                  fontSize: "18px",
                  lineHeight: "1",
                  letterSpacing: "0em",
                }}
              >
                {statsDescription}
              </p>
            </div>

            <div className=" relative w-[200px] h-[138px] flex flex-row">
              <div>
                <h2
                  className="text-[rgba(195,50,65,1)]"
                  style={{
                    fontFamily: "nohemi",
                    fontWeight: 700,
                    fontSize: "150px",
                    lineHeight: "1.2",
                    letterSpacing: "0em",
                    textAlign: "center",
                  }}
                >
                  {courseAmount}
                </h2>
              </div>
              <div className="absolute left-47.5 bottom-20">
                <p
                  className="text-[rgba(195,50,65,1)]"
                  style={{
                    fontFamily: "nohemi",
                    fontWeight: 700,
                    fontSize: "64px",
                    lineHeight: "1.2",
                    letterSpacing: "0em",
                    textAlign: "center",
                  }}
                >
                  +
                </p>
              </div>
            </div>
          </div>
        ) : (
          // 2nd card

          <div>
            <div className="group absolute w-[161px] h-[23px] flex gap-2 top-[40px] left-[393px] cursor-pointer">
              <button
                className="text-red-50"
                style={{
                  fontFamily: "nohemi",
                  fontWeight: 500,
                  fontSize: "15px",
                  lineHeight: "100%",
                  letterSpacing: "0%",
                  textAlign: "center",
                }}
              >
                View all courses
              </button>

              <button
                style={{
                  width: "20px",
                  height: "20px",
                  transition: "transform 1.5s ease-in-out",
                }}
                className="group-hover:translate-x-1"
              >
                <Image
                  alt="arrow_button"
                  src={"/images/arrow_button.png"}
                  width={20}
                  height={20}
                />
              </button>
            </div>

            {/* images */}
            <div className="absolute w-[459.52px] h-[93.36px] gap-[42px] flex flex-row items-center top-[126px] left-[66px] ">
              <Image
                alt="react icon"
                src={"/images/react.png"}
                width={75}
                height={75}
                className="object-contain"
                loading="eager"
              />
              <Image
                alt="media icon"
                src={"/images/media.png"}
                width={75}
                height={75}
                className="object-contain"
                loading="eager"
              />
              <Image
                alt="vuejs icon"
                src={"/images/vuejs.png"}
                width={75}
                height={75}
                className="object-contain"
                loading="eager"
              />
              <Image
                alt="canva icon"
                src={"/images/canva.png"}
                width={75}
                height={75}
                className="object-contain"
                loading="eager"
              />
            </div>

            {/* bottom content */}
            <div className=" absolute top-[280px]  left-[75px]  w-[442px] h-[138px] flex flex-row-reverse justify-between items-end">
              <div className="flex flex-col w-[218px] h-[98px] gap-[12px]">
                <h2
                  className="text-red-50"
                  style={{
                    fontFamily: '"Outfit", sans-serif',
                    fontWeight: 700,
                    fontSize: "32px",
                    lineHeight: "1",
                    letterSpacing: "0em",
                    textAlign: "left",
                  }}
                >
                  {statsTitle}
                </h2>
                <p
                  className="text-red-50 font-medium"
                  style={{
                    fontFamily: "sans-serif",
                    fontSize: "18px",
                    lineHeight: "1",
                    letterSpacing: "0em",
                  }}
                >
                  {statsDescription}
                </p>
              </div>

              <div className=" relative w-[200px] h-[138px] flex flex-row">
                <div>
                  <h2
                    className="text-red-50"
                    style={{
                      fontFamily: "nohemi",
                      fontWeight: 700,
                      fontSize: "150px",
                      lineHeight: "1.2",
                      letterSpacing: "0em",
                      textAlign: "center",
                    }}
                  >
                    {courseAmount}
                  </h2>
                </div>
                <div className="absolute left-47.5 bottom-20">
                  <p
                    className="text-red-50"
                    style={{
                      fontFamily: "nohemi",
                      fontWeight: 700,
                      fontSize: "64px",
                      lineHeight: "1.2",
                      letterSpacing: "0em",
                      textAlign: "center",
                    }}
                  >
                    +
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatsCard;
