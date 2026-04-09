import { BackSlide } from "@/app/(ui-task)/task-1/ui-1/page";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import React from "react";

const CarouselCard = ({
  bgColor,
  frontTitle,
  frontSub,
  frontDesc,
  carouselData = [],
  SVGIcon,
  svgClass,
  textPosition,
}: {
  bgColor: string;
  textPosition: string;
  frontTitle: string;
  frontSub: string;
  frontDesc: string;
  carouselData?: BackSlide[];
  SVGIcon: React.ComponentType;
  svgClass: string;
}) => {
  return (
    <div
      className={`group @container ${bgColor} relative w-[592px] h-[341px] rounded-4xl flex flex-col  cursor-pointer mb-4`}
    >
      {/* --- FRONT SLIDE --- */}
      <div
        className={
          carouselData && carouselData.length > 0
            ? `absolute  w-full h-full inset-0 transition-all duration-700 ease-in-out transform group-hover:-translate-x-full group-hover:opacity-0 flex flex-col ${textPosition} justify-center`
            : `absolute inset-0   w-full h-full flex flex-col ${textPosition} justify-center`
        }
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

      {carouselData && carouselData.length > 0 ? (
        <div className="absolute inset-0 w-full h-full rounded-4xl overflow-hidden transition-all duration-700 ease-in-out transform  opacity-0 group-hover:translate-x-0 group-hover:opacity-100  backdrop-blur-md">
          <Carousel className="w-full h-full">
            <CarouselContent className="ml-0">
              {carouselData.map((item, index) => (
                <CarouselItem key={index} className="pl-0">
                  <Card className="w-[592px] h-[341px] bg-transparent">
                    <CardContent className="flex flex-col w-full h-full items-center justify-center">
                      <div
                        className={`flex flex-col justify-center px-12 ${
                          item.contentClassName === "items-start"
                            ? "items-start"
                            : "items-center"
                        }`}
                      >
                        <div className={`${item.titleWidth || "w-full"}`}>
                          <p className="text-white text-center font-bold text-[19.9px] leading-[120%] tracking-wide mb-4 mt-12">
                            {item.title}
                          </p>
                        </div>
                        <div className="relative mb-1">
                          <Image
                            src={item.imageSrc}
                            alt="carousel image"
                            height={500}
                            width={500}
                            className="w-auto h-auto object-contain"
                            loading="eager"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            {/* Ensure buttons have high z-index */}
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-white/20 hover:bg-white/40 border-none text-white" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-white/20 hover:bg-white/40 border-none text-white" />
          </Carousel>
        </div>
      ) : null}
    </div>
  );
};

export default CarouselCard;
