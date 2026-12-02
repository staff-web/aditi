import svgPaths from "./svg-fpj9nrvrlx";
type ButtonProps = {
  className?: string;
  property1?: "Default";
};

function Button({ className, property1 = "Default" }: ButtonProps) {
  const isDefault = property1 === "Default";
  return (
    <div className={className || "bg-white relative rounded-[12px]"}>
      <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex gap-[12px] items-center px-[16px] py-[8px] relative size-full">
          <div className={`-translate-x-1/2 -translate-y-1/2 absolute h-[98px] top-1/2 ${isDefault ? "bg-[#b51d39] left-1/2 w-[199px]" : "bg-white left-[calc(50%-214px)] w-[107px]"}`} data-name="Frame" />
          <p className={`[word-break:break-word] capitalize font-["Inter:Medium",sans-serif] font-medium leading-[24px] not-italic relative shrink-0 text-[16px] text-center whitespace-nowrap ${isDefault ? "text-white" : "text-[#b51d39]"}`}>Get In Touch</p>
        </div>
      </div>
      <div aria-hidden className={`absolute border border-solid inset-0 pointer-events-none rounded-[12px] ${isDefault ? "border-white shadow-[0px_0px_12px_0px_rgba(255,255,255,0.4)]" : "border-[#b51d39]"}`} />
    </div>
  );
}

function F() {
  return (
    <div className="absolute h-[57px] left-0 top-0 w-[120px]" data-name="F1">
      <svg className="absolute block inset-0 size-full" fill="none" height="57" preserveAspectRatio="none" viewBox="0 0 120 57" width="120">
        <g id="F1">
          <g id="Vector">
            <path d={svgPaths.p37bc7b80} fill="#B51D39" />
            <path d={svgPaths.pbb73880} fill="#B51D39" />
            <path d={svgPaths.p1a427180} fill="#B51D39" />
            <path d={svgPaths.p2ff60a00} fill="#B51D39" />
            <path d={svgPaths.p33e1700} fill="#B51D39" />
            <path d={svgPaths.p19633f00} fill="#B51D39" />
            <path d={svgPaths.p366d6300} fill="#B51D39" />
            <path d={svgPaths.p26d65410} fill="#B51D39" />
            <path d={svgPaths.p319f3080} fill="#B51D39" />
            <path d={svgPaths.p30c6e780} fill="#B51D39" />
            <path d={svgPaths.p1b71fb80} fill="#B51D39" />
            <path d={svgPaths.p214dbb00} fill="#B51D39" />
            <path d={svgPaths.p610b300} fill="#B51D39" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g id="Frame">
          <path d={svgPaths.p3cfe5200} fill="black" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" height="16" preserveAspectRatio="none" viewBox="0 0 16 16" width="16">
        <g id="Frame">
          <path d={svgPaths.p3cfe5200} fill="black" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute h-[44px] left-[152px] top-[6.5px] w-[583px]">
      <div className="absolute left-0 top-[6px]" data-name="Menu Bar Dropdown">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[4px] py-[8px] relative size-full">
            <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">What we do</p>
            <Frame />
          </div>
        </div>
      </div>
      <div className="absolute left-[158px] top-[6px]" data-name="Menu Bar Dropdown">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex gap-[8px] items-center px-[4px] py-[8px] relative size-full">
            <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">Who we are</p>
            <Frame1 />
          </div>
        </div>
      </div>
      <div className="absolute left-[316px] top-[8px]" data-name="Component 88">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[4px] py-[8px] relative size-full">
            <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`Customer & Partner`}</p>
          </div>
        </div>
      </div>
      <div className="absolute left-[510px] top-[8px]" data-name="Component 90">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[4px] py-[8px] relative size-full">
            <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">Portfolio</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute h-[57px] left-[72px] top-[12px] w-[735px]">
      <F />
      <Frame6 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" height="24" preserveAspectRatio="none" viewBox="0 0 24 24" width="24">
        <g id="Frame">
          <path d={svgPaths.pfb01800} fill="black" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" height="12" preserveAspectRatio="none" viewBox="0 0 12 12" width="12">
        <g id="Frame">
          <path d={svgPaths.p11746cf0} fill="black" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center p-[8px] relative rounded-[100px] shrink-0" data-name="button">
      <Frame2 />
      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[14px] text-black whitespace-nowrap">English</p>
      <Frame3 />
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[322px] px-[4px] py-[8px] rounded-[10px] top-0" data-name="button">
      <Button2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute left-[647px] size-[32px] top-[12px]" data-name="Frame">
      <svg className="absolute block inset-0 size-full" fill="none" height="32" preserveAspectRatio="none" viewBox="0 0 32 32" width="32">
        <g id="Frame">
          <path d={svgPaths.p218f7000} fill="black" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container() {
  return (
    <div className="absolute h-[56px] left-[1169px] top-[12.5px] w-[679px]" data-name="Container">
      <div className="absolute left-0 top-[14px]" data-name="Component 91">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[4px] py-[8px] relative size-full">
            <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`Insight & Innovation`}</p>
          </div>
        </div>
      </div>
      <div className="absolute left-[193px] top-[14px]" data-name="Component 89">
        <div className="flex flex-row items-center size-full">
          <div className="content-stretch flex items-center px-[4px] py-[8px] relative size-full">
            <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] capitalize font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-black whitespace-nowrap">{`ESG & SDG`}</p>
          </div>
        </div>
      </div>
      <Button1 />
      <Button className="absolute bg-white left-[482px] rounded-[12px] top-[8px]" />
      <Frame4 />
    </div>
  );
}

export default function Div() {
  return (
    <div className="relative size-full" data-name="div">
      <Frame5 />
      <Container />
    </div>
  );
}