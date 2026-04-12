import CarouselCard from "@/app/component-card-svg/card/CarouselCard";
import ClarityCard from "@/app/component-card-svg/card/ClarityCard";
import BoyWriting from "@/app/component-card-svg/svg/BoyWriting";
import HeadphoneGirl from "@/app/component-card-svg/svg/HeadphoneGirl";
import LaptopBoy from "@/app/component-card-svg/svg/LaptopBoy";
import RightArrow from "@/app/component-card-svg/svg/RightArrow";
import ThinkingBoy from "@/app/component-card-svg/svg/ThinkingBoy";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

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
    <div className="flex flex-col flex-wrap items-center justify-center">
      <p className="text-start w-full text-xl text-gray-600 px-30 pt-2">
        Your SkillShikshya Journey{" "}
      </p>
      <div className="flex items-center justify-between w-full">
        <div className="w-full flex items-center pb-10">
          <p className="text-left pl-29 font-bold text-4xl">
            <span className="text-emerald-600 font-bold text-4xl">Step</span>{" "}
            In.{" "}
            <span className="text-emerald-600 font-bold text-4xl">Skill</span>{" "}
            Up.{" "}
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
        <div className="pr-29 flex gap-2 cursor-pointer">
          <Link href={"/task-1/ui-2"}>
            <Button
              variant={"default"}
              className="flex items-center w-[100px] justify-center hover:cursor-pointer"
            >
              UI-2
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
