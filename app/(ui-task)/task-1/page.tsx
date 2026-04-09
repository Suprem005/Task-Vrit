import Card from "@/app/components/card/ClarityCard";
import BoyWriting from "@/app/components/svg/BoyWriting";
import HeadphoneGirl from "@/app/components/svg/HeadphoneGirl";
import LaptopBoy from "@/app/components/svg/LaptopBoy";
import ThinkingBoy from "@/app/components/svg/ThinkingBoy";
import React from "react";

const Task1 = () => {
  return (
    <div className=" flex flex-wrap items-center justify-center gap-8 ">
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
      <Card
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

      <Card
        SVGIcon={BoyWriting}
        bgColor="bg-[rgba(84,146,160,1)]"
        frontTitle="Learn by Doing"
        frontSub="Practical skills, real projects."
        frontDesc="Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create-leading to true mastery."
        svgClass="left-88 top-5"
        textPosition="items-start text-left pl-3"
      />
      <Card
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

      <Card
        SVGIcon={LaptopBoy}
        bgColor="bg-[rgba(168,137,100,1)]"
        frontTitle="Achieve & Showcase"
        frontSub="Build your portfolio, get job-ready."
        frontDesc="Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion or your own"
        svgClass="left-74 top-9 rotate-6"
        textPosition="items-start pl-3 text-left"
      />
    </div>
  );
};

export default Task1;
