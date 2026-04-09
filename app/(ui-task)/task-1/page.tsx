import ClarityCard from "@/app/component/card/ClarityCard";
import LearnByDoingCard from "@/app/component/card/CarouselCard";
import BoyWriting from "@/app/component/svg/BoyWriting";
import HeadphoneGirl from "@/app/component/svg/HeadphoneGirl";
import LaptopBoy from "@/app/component/svg/LaptopBoy";
import ThinkingBoy from "@/app/component/svg/ThinkingBoy";

import React from "react";
import CarouselCard from "@/app/component/card/CarouselCard";
import Image from "next/image";

export interface BackSlide {
  title: string;
  imageSrc: string;
  contentClassName?: string;
  titleWidth?: string;
}

const LearnByDoingData: BackSlide[] | null = [
  {
    title: "Focused faces-learning mode: ON!",
    imageSrc: "/images/learn1.png",
    contentClassName: "items-start",
    titleWidth: "w-[200px]",
  },
  {
    title: "Laptops, lessons, and a whole lot of growth!",
    imageSrc: "/images/learn2.png",
    contentClassName: "items-center",
  },
];

const Task1 = () => {
  return (
    <div className="flex flex-col flex-wrap items-center justify-center gap-10">
      {/* <div
        className="bg-[rgba(244,91,91,1)]
 relative w-[592px] h-[341px] rounded-4xl flex items-center justify-center mb-8"
      >
        <div className="absolute top-[41px] left-[250px] flex flex-col gap-4 pr-8">
          <p className=" text-white font-bold text-[30px]  text-right tracking-wide pt-5">
            Start With Clarity!
          </p>
          <p className=" text-white font-normal text-[19.9px]  text-right tracking-wide pb-4">
            Step into a better learning path.
          </p>
          <p className=" text-white font-normal text-[14.5px] text-right tracking-wide font-stretch-extra-expanded">
            Overwhelmed by too many learning options? SkillShikshya provides a
            clear, curated roadmap from the start. Whether you&apos;re a
            beginner or upskilling, we have a path tailored to your growth.
          </p>
        </div>

        <div className=" absolute right-88 top-5 ">
          <ThinkingBoy />
        </div>
      </div> */}
      <div className="w-full flex items-center justify-start">
        <p className="text-left pl-29 font-bold text-4xl">
          <span className="text-emerald-600 font-bold text-4xl">Step</span> In.{" "}
          <span className="text-emerald-600 font-bold text-4xl">Skill</span> Up.{" "}
          <span className="text-emerald-600 font-bold text-4xl">Stand</span>{" "}
          Out.
        </p>
        <Image
          src="/images/rocket.jpg"
          alt="rocket"
          height={70}
          width={70}
          className="h-full w-auto object-cover rounded-2xl"
        />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-8">
        <ClarityCard
          SVGIcon={ThinkingBoy}
          bgColor="bg-[rgba(244,91,91,1)]"
          frontTitle="Start With Clarity!"
          frontSub=" Step into a better learning path."
          frontDesc=" Overwhelmed by too many learning options? SkillShikshya provides a
            clear, curated roadmap from the start. Whether you're a
            beginner or upskilling, we have a path tailored to your growth."
          svgClass="right-88 top-5"
          textPosition="items-end pr-3 text-right"
          backText="Clarity unlocked- stickers, sips, and skills all in one go!"
        />
        <CarouselCard
          SVGIcon={BoyWriting}
          bgColor="bg-[rgba(84,146,160,1)]"
          frontTitle="Learn by Doing"
          frontSub="Practical skills, real projects."
          frontDesc="Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create-leading to true mastery."
          svgClass="left-88 top-5"
          textPosition="items-start text-left pl-3"
          carouselData={LearnByDoingData}
        />
        <CarouselCard
          SVGIcon={HeadphoneGirl}
          bgColor="bg-[rgba(108,100,168,1)]"
          frontTitle="Get Mentored & Supported"
          frontSub="You're not learning alone."
          frontDesc="Stuck or need feedback? SkillShikshya's community of mentors
            and learners has your back with live support, interactive
            discussions, and expert insights. You're never on your own."
          svgClass="right-88 top-25 -left-[79.92px]"
          textPosition="items-end pr-3 text-right"
        />
        <CarouselCard
          SVGIcon={LaptopBoy}
          bgColor="bg-[rgba(168,137,100,1)]"
          frontTitle="Achieve & Showcase"
          frontSub="Build your portfolio, get job-ready."
          frontDesc="Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion or your own"
          svgClass="left-74 top-9 rotate-6"
          textPosition="items-start pl-3 text-left"
        />
      </div>
    </div>
  );
};

export default Task1;
