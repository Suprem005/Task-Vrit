import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  ChevronLeftCircle,
  ChevronRight,
  ChevronRightCircle,
} from "lucide-react";
import Image from "next/image";
import React from "react";

const ClarityCard = ({
  bgColor,
  frontTitle,
  frontSub,
  frontDesc,
  backText = "Explore the curriculum and start your journey with expert guidance.",
  SVGIcon,
  svgClass,
  textPosition,
}: {
  bgColor: string;
  textPosition: string;
  frontTitle: string;
  frontSub: string;
  frontDesc: string;
  backText?: string;
  SVGIcon: React.ComponentType;
  svgClass: string;
}) => {
  return (
    <div
      className={`group @container ${bgColor} relative w-[592px] h-[341px] rounded-4xl  cursor-pointer mb-4`}
    >
      {/* --- FRONT SLIDE --- */}
      <div
        className={`absolute inset-0 w-full h-full transition-all duration-700 ease-in-out transform group-hover:-translate-x-full group-hover:opacity-0 flex flex-col ${textPosition} justify-center`}
      >
        {/* Text Content */}
        <div
          className={`absolute w-[445px] z-10 flex flex-col ${textPosition} gap-4`}
        >
          <p
            className={`text-white font-bold text-[30px] leading-[120%] tracking-wide  ${textPosition} `}
          >
            {frontTitle}
          </p>
          <p
            className={`text-white font-normal text-[19.9px] leading-[120%] tracking-wide  ${textPosition}`}
          >
            {frontSub}
          </p>
          <div className={`flex flex-col`}>
            <p
              className={`text-white font-normal text-wrap text-[16px] w-[280px] tracking-wide  ${textPosition}`}
            >
              {frontDesc}
            </p>
          </div>
        </div>

        {/* SVG */}
        <div
          className={`absolute transition-all animate-svg-bounce z-20 ${svgClass}`}
        >
          <SVGIcon />
        </div>
      </div>

      {/* --- SECOND SLIDE (Back) --- */}
      <div className="absolute inset-0 w-full h-full rounded-4xl flex items-start justify-between px-8 transition-all duration-700 ease-in-out transform translate-x-full opacity-0 group-hover:translate-x-0 group-hover:opacity-100  backdrop-blur-sm">
        {/* Left Side: Main Image Wrapper */}
        <div className="relative h-full flex items-end">
          <div className="absolute top-[24px] left-[25px] z-20 -rotate-70">
            <Image
              src="/images/wow.png"
              alt="wow sticker"
              height={100}
              width={100}
              className="object-contain w-auto h-auto"
            />
          </div>

          <div className="h-[90%] w-auto">
            <Image
              src="/images/clarity_dai.png"
              alt="clarity dai"
              height={400}
              width={300}
              className="h-full w-auto object-cover rounded-2xl"
            />
          </div>
        </div>
        <div className="absolute bottom-[2px] left-[350px] z-20 ">
          <Image
            src="/images/wow.png"
            alt="wow sticker"
            height={100}
            width={100}
            className="w-auto h-auto object-contain"
          />
        </div>
        {/*Text Content */}
        <div className="w-[280px] pr-4 pt-18">
          <p className="text-white text-right font-bold text-[20px] leading-tight tracking-wide">
            {backText}
          </p>
        </div>
        <ChevronLeftCircle
          size={24}
          strokeWidth={1}
          color="white"
          className="absolute top-1/2 left-4 cursor-pointer"
        />
        <ChevronRightCircle
          size={24}
          strokeWidth={1}
          color="white"
          className="absolute top-1/2 right-4 cursor-pointer "
        />
      </div>
    </div>
  );
};

export default ClarityCard;
