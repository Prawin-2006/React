import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const featureCards = [
  {
    icon: "/figmaAssets/image-11.png",
    title: "Listen & Learm",
    description: "Mader camprhetssion through\nreld sudfto boeet tests",
    bgColor: "bg-[#c7dff2fe]",
    borderColor: "border-[#d3e9f9]",
    titleColor: "text-[#687c8b]",
    descColor: "text-[#94a8b9]",
    iconWidth: "w-[25px]",
    iconHeight: "h-6",
  },
  {
    icon: "/figmaAssets/image-10.png",
    title: "Speak Confidenly",
    description: "Real inne Al tradiack impro es\nRucnecy and sEarA",
    bgColor: "bg-[#cee3f3]",
    borderColor: "border-[#d4e9f7]",
    titleColor: "text-[#6b7b87]",
    descColor: "text-[#95a8b4]",
    iconWidth: "w-[17px]",
    iconHeight: "h-6",
  },
  {
    icon: "/figmaAssets/image-9.png",
    title: "Speak Confidenty",
    description: "Re-sk Pims Ar loasbeclmerovs\nfutency and acotnt",
    bgColor: "bg-[#d4e8f5]",
    borderColor: "border-[#d7eaf7]",
    titleColor: "text-[#707f88]",
    descColor: "text-[#9fb0ba]",
    iconWidth: "w-4",
    iconHeight: "h-6",
  },
  {
    icon: "/figmaAssets/image-8.png",
    title: "Write Better",
    description: "Gulsed wilom wsh, goomner\ncarrectiten and lone fecdlbock",
    bgColor: "bg-[#d9ebf7fe]",
    borderColor: "border-[#dbecf7]",
    titleColor: "text-[#717e87]",
    descColor: "text-[#9faeb7]",
    iconWidth: "w-[18px]",
    iconHeight: "h-[23px]",
  },
];

const benefitCards = [
  {
    icon: "/figmaAssets/image-5.png",
    title: "Access 10 premium LSBW tasts\nfor Fres",
    description: "comvmnicalton weidtne",
    bgColor: "bg-[#c9e1f2]",
    borderColor: "border-[#d3e9f7]",
    titleColor: "text-[#91a5b5]",
    descColor: "text-[#8ba1b2]",
  },
  {
    icon: "/figmaAssets/image-4.png",
    title: "Iwke to an eapert HR",
    description: "ton asppenter bufge",
    bgColor: "bg-[#d2e6f4]",
    borderColor: "border-[#d9ecf8]",
    titleColor: "text-[#9bacb8]",
    descColor: "text-[#9aabb7]",
  },
  {
    icon: "/figmaAssets/image-3.png",
    title:
      '"I with Tto had had this during my\ncamabe\nintemnivwo. - Ht, infeays',
    description: "",
    bgColor: "bg-[#d9ebf6]",
    borderColor: "border-transparent",
    titleColor: "text-[#a2b0b8]",
    descColor: "",
  },
];

export const LandingPage = (): JSX.Element => {
  return (
    <div className="w-full min-h-screen flex">
      <div className="min-h-screen w-full flex flex-col items-center justify-end bg-[url(/figmaAssets/image.png)] bg-cover bg-center">
        <section className="w-full h-[387px] relative mb-[15px] flex justify-center">
          <div className="w-full max-w-[1400px] h-full relative">
          <img
            className="absolute inset-0 w-full h-full rounded-[33px_12px_19px_16px] object-cover"
            alt="Background"
            src="/figmaAssets/background-1.png"
          />

          <div className="absolute right-[632px] bottom-[336px] w-[245px] h-[18px] flex items-center justify-center [font-family:'Inter',Helvetica] font-bold text-[#6c7f8c] text-[10.3px] tracking-[0] leading-[normal]">
            TuneEng: Tune in Fluency, Tune out Hesctancy.
          </div>

          <h1 className="absolute right-[257px] bottom-[268px] w-[402px] h-[60px] flex items-center justify-center [font-family:'Inter',Helvetica] font-normal text-[#3b4a56] text-[22.6px] text-center tracking-[0] leading-[27.2px]">
            Master English Communication with
            <br />
            with Al Precision Al Precision
          </h1>

          <p className="absolute right-[285px] bottom-[247px] w-[352px] h-[17px] flex items-center justify-center [font-family:'Inter',Helvetica] font-normal text-[#8c9daa] text-[9.6px] tracking-[0] leading-[normal]">
            Learn Listening, Reading.and Wriing —guided by Al, perfested by
            practice.
          </p>

          <div className="absolute right-[431px] bottom-[196px] w-[184px] h-[39px]">
            <Button className="absolute right-1 bottom-[3px] w-44 h-[31px] bg-[#254ab6] hover:bg-[#254ab6]/90 rounded-[13px] border border-solid border-[#2c51ac] h-auto">
              <img
                className="w-[15px] h-4 object-cover mr-2"
                alt="Icon"
                src="/figmaAssets/image-12.png"
              />
              <span className="font-normal text-[#a7bde0] text-[13.8px] tracking-[0] leading-[normal]">
                Pre-Register Now
              </span>
            </Button>
          </div>

          <Button
            variant="link"
            className="absolute right-[338px] bottom-52 w-[77px] h-4 flex items-center justify-center [font-family:'Inter',Helvetica] font-bold text-[#6a83ad] text-xs tracking-[0] leading-[normal] h-auto p-0"
          >
            Watch Demo
          </Button>

          <img
            className="right-[106px] bottom-[223px] w-[98px] h-[98px] absolute object-cover"
            alt="Decorative element"
            src="/figmaAssets/image-7.png"
          />

          <img
            className="right-[323px] bottom-[210px] w-[11px] h-[9px] absolute object-cover"
            alt="Decorative element"
            src="/figmaAssets/image-6.png"
          />

          <div className="absolute right-[156px] bottom-[42px] flex gap-4">
            {featureCards.map((card, index) => (
              <Card
                key={index}
                className={`w-[140px] h-[109px] ${card.bgColor} rounded-[10px] border ${card.borderColor}`}
              >
                <CardContent className="p-0 flex flex-col items-center justify-between h-full pt-6 pb-[22px]">
                  <img
                    className={`${card.iconWidth} ${card.iconHeight} object-cover`}
                    alt={card.title}
                    src={card.icon}
                  />
                  <h3
                    className={`w-[89px] h-4 flex items-center justify-center [font-family:'Inter',Helvetica] font-normal ${card.titleColor} text-[10.3px] tracking-[0] leading-[normal]`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`w-[107px] h-[21px] flex items-center justify-center [font-family:'Inter',Helvetica] font-light ${card.descColor} text-[7.3px] text-center tracking-[0] leading-[10.3px] whitespace-pre-line`}
                  >
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          </div>
        </section>

        <section className="w-full h-[395px] relative flex justify-center">
          <div className="w-full max-w-[1400px] h-full relative">
          <img
            className="absolute inset-0 w-full h-full rounded-[25px_10px_6px_0px] object-cover"
            alt="Background"
            src="/figmaAssets/background.png"
          />

          <h2 className="absolute right-[387px] bottom-[362px] w-[153px] h-[21px] flex items-center justify-center [font-family:'Inter',Helvetica] font-normal text-[#51616d] text-[18.8px] tracking-[0] leading-[normal] whitespace-nowrap">
            Built for the Bold
          </h2>

          <p className="absolute right-[254px] bottom-[301px] w-[419px] h-[49px] flex items-center justify-center [font-family:'Inter',Helvetica] font-normal text-[#8296a4] text-[10.6px] text-center tracking-[0] leading-[15.2px]">
            TunEhng is built by educators and engimerrs who understand how
            dffricult
            <br />
            placenent can bo be, With curated test sets, cdlarstirive Al
            leerring, Tuinting heipg
            <br />
            helps you commuricate with confidence.
          </p>

          <img
            className="right-[287px] bottom-[159px] w-[337px] h-[126px] absolute object-cover"
            alt="Laptop illustration"
            src="/figmaAssets/image-2.png"
          />

          <h3 className="absolute right-[354px] bottom-[118px] w-[260px] h-6 flex items-center justify-center [font-family:'Inter',Helvetica] font-normal text-[#5d6a74] text-[17.8px] tracking-[0] leading-[normal]">
            What You Get in Early Access
          </h3>

          <div className="absolute right-[199px] bottom-[22px] flex gap-4">
            {benefitCards.map((card, index) => (
              <Card
                key={index}
                className={`w-[167px] h-[88px] ${card.bgColor} rounded-[9px] border ${card.borderColor}`}
              >
                <CardContent className="p-0 flex flex-col items-center justify-between h-full pt-[14px] pb-3">
                  <img
                    className="w-[19px] h-[19px] object-cover"
                    alt="Benefit icon"
                    src={card.icon}
                  />
                  <p
                    className={`w-[118px] h-[23px] flex items-center justify-center [font-family:'Inter',Helvetica] font-normal ${card.titleColor} text-[7.3px] tracking-[0] leading-[11.2px] text-center whitespace-pre-line`}
                  >
                    {card.title}
                  </p>
                  {card.description && (
                    <p
                      className={`w-[89px] h-[11px] flex items-center justify-center [font-family:'Inter',Helvetica] font-light ${card.descColor} text-[7.8px] tracking-[0] leading-[normal]`}
                    >
                      {card.description}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
          </div>
        </section>

        <section className="w-full h-[166px] relative mb-[23px] flex justify-center">
          <div className="w-full max-w-[1400px] h-full relative">
          <Card className="absolute inset-0 w-full h-full bg-[#fdfefd] rounded-[3px_0px_9px_15px] border border-solid border-[#d7e1eb]">
            <CardContent className="p-0 flex flex-col items-center justify-center h-full">
              <p className="w-[462px] h-6 flex items-center justify-center [font-family:'Inter',Helvetica] font-normal text-[#808080] text-[16.9px] tracking-[0] leading-[normal] mb-6">
                Be the first to experience /the future of English flucency.
              </p>

              <Button className="w-[165px] h-[43px] bg-[#fbfdfb] hover:bg-[#fbfdfb]/90 rounded border-2 border-solid border-[#8b95b8] h-auto mb-4">
                <img
                  className="w-[11px] h-2.5 object-cover mr-2"
                  alt="Icon"
                  src="/figmaAssets/image-1.png"
                />
                <span className="font-bold text-[#7c8cac] text-[12.9px] tracking-[0] leading-[normal]">
                  Pre-Register Free
                </span>
              </Button>

              <p className="w-[254px] h-[18px] flex items-center justify-center [font-family:'Inter',Helvetica] font-normal text-[#9d9d9d] text-[11.2px] tracking-[0] leading-[normal]">
                Limited early access ·No cost · Instant updates
              </p>
            </CardContent>
          </Card>
          </div>
        </section>
      </div>
    </div>
  );
};
