"use client";
import CarouselCard from "@/app/component-card-svg/card/CarouselCard";
import ClarityCard from "@/app/component-card-svg/card/ClarityCard";
import StatsCard from "@/app/component-card-svg/card/StatsCard";
import BoyWriting from "@/app/component-card-svg/svg/BoyWriting";
import HeadphoneGirl from "@/app/component-card-svg/svg/HeadphoneGirl";
import LaptopBoy from "@/app/component-card-svg/svg/LaptopBoy";
import RightArrow from "@/app/component-card-svg/svg/RightArrow";
import ThinkingBoy from "@/app/component-card-svg/svg/ThinkingBoy";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export interface StatsCardDataType {
  id: number;
  courseAmount: string;
  statsTitle: string;
  statsDescription: string;
}

const StatsCardData: StatsCardDataType[] | [] = [
  {
    id: 1,
    courseAmount: "23",
    statsTitle: "All Courses",
    statsDescription: "courses you're powering through right now.",
  },
  {
    id: 2,
    courseAmount: "05",
    statsTitle: "Upcoming Courses",
    statsDescription: "exciting new courses waiting to boost your skills.",
  },
  {
    id: 3,
    courseAmount: "10",
    statsTitle: "Ongoing Courses",
    statsDescription: "currently happening—don’t miss out on the action!",
  },
];

const UiTwo = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const handleToggle = (id: number) => {
    setExpandedId((prevId) => (prevId === id ? null : id));
  };

  return (
    <div className="flex flex-col flex-wrap items-center justify-center gap-10 pt-8 ">
      <div className="flex flex-col items-start w-full px-30">
        <p className="text-start text-xl text-gray-600">
          Explore our classes and master trending skills!{" "}
        </p>
      </div>
      <div className="flex items-center justify-between w-full ">
        <div className="w-full flex items-center ">
          <p className="text-left pl-29 font-bold text-4xl">
            Dive Into{" "}
            <span className="text-emerald-600 font-bold text-4xl">
              What&apos;s Hot Right Now!
            </span>{" "}
          </p>
          <Image
            src="/images/fire.png"
            alt="rocket"
            height={40}
            width={40}
            className="h-full w-auto object-contain rounded-2xl"
          />
        </div>
        <div className="pr-29 flex gap-2 cursor-pointer">
          <Link href={"/task-1/ui-1"}>
            <Button
              variant={"default"}
              className="flex items-center w-[100px] justify-center hover:cursor-pointer"
            >
              UI-1
              <RightArrow />
            </Button>
          </Link>
          <Link href={"/users"}>
            <Button
              variant={"default"}
              className="flex items-center w-[100px] justify-center hover:cursor-pointer"
            >
              Task-2
              <RightArrow />
            </Button>
          </Link>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-8">
        {StatsCardData.map((item, index) => (
          <div key={index}>
            <StatsCard
              id={item.id}
              statsTitle={item.statsTitle}
              statsDescription={item.statsDescription}
              courseAmount={item.courseAmount}
              isExpanded={expandedId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default UiTwo;
