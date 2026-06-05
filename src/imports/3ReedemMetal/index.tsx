import svgPaths from "./svg-nin6ekgnw7";
import imgScreenshot20220819At3002 from "./2a71bc65a27ba8dbd1eb48eef319356a2f8c5cc0.png";
import imgGoldIngots1 from "./9b0645044a30966923e36a76b258b4ba7d4f5028.png";
import imgSilverMetal from "./f021a3b96845911704bdc838ddffa9c8a4403e25.png";
import { imgScreenshot20220819At3001 } from "./svg-3nmb6";

function Battery() {
  return (
    <div className="absolute inset-[14.29%_3.29%_31.75%_90.77%]" data-name="Battery">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24.8826 11.3333">
        <g id="Battery">
          <rect height="10.3333" id="Border" opacity="0.35" rx="2.16667" stroke="var(--stroke-0, black)" width="21.5015" x="0.5" y="0.5" />
          <path d={svgPaths.p1f9ea780} fill="var(--fill-0, black)" id="Cap" opacity="0.4" />
          <rect fill="var(--fill-0, black)" height="7.33333" id="Capacity" rx="1.33333" width="18.4103" x="2.04559" y="2" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[34.29%_51.87%_34.29%_5.45%]">
      <div className="absolute inset-[35.71%_89.09%_35.71%_5.45%]" data-name="Vector">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.3455 20">
          <path d={svgPaths.pe50b100} fill="var(--fill-0, #1A1E24)" id="Vector" />
        </svg>
      </div>
      <div className="[word-break:break-word] absolute flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold inset-[34.29%_51.87%_34.29%_16.59%] justify-center leading-[0] text-[#1a1e24] text-[18px] whitespace-nowrap">
        <p className="leading-[normal]">Reedem Metal</p>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents inset-[34.29%_57.95%_34.29%_5.45%]">
      <Group1 />
    </div>
  );
}

function MaskGroup() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0" data-name="Mask group">
      <div className="col-1 mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-size-[60px_60px] ml-0 mt-0 relative rounded-[4px] row-1 size-[60px]" style={{ maskImage: `url("${imgScreenshot20220819At3001}")` }} data-name="Screenshot 2022-08-19 at 3.00 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full" src={imgScreenshot20220819At3002} />
      </div>
    </div>
  );
}

function Group2() {
  return (
    <div className="[word-break:break-word] grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 whitespace-nowrap">
      <div className="col-1 flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center ml-0 mt-0 relative row-1 text-[#363157] text-[16px]">
        <p className="leading-[normal]">Aadhyalakshmi Gold</p>
      </div>
      <div className="col-1 flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center ml-0 mt-[29px] relative row-1 text-[#878a9c] text-[14px]">
        <p className="leading-[normal]">HSR Layout, Banaglore</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute content-stretch flex gap-[16px] items-center justify-center leading-[0] left-[24px] top-[124px]">
      <MaskGroup />
      <Group2 />
    </div>
  );
}

function Images1() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[9px] mt-[9px] place-items-start relative row-1" data-name="Images">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[36px]" data-name="gold-ingots 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgGoldIngots1} />
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[54px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 54">
          <circle cx="27" cy="27" fill="var(--fill-0, #FFFAEF)" id="Ellipse 1552" r="27" />
        </svg>
      </div>
      <Images1 />
    </div>
  );
}

function Images() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Images">
      <Group3 />
    </div>
  );
}

function CaptionText() {
  return (
    <div className="[word-break:break-word] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Caption-text">
      <div className="col-1 flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center ml-0 mt-0 relative row-1 text-[#040f30] text-[16px] w-[54.452px]">
        <p className="leading-[normal]">Gold</p>
      </div>
      <div className="col-1 flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center ml-0 mt-[26px] relative row-1 text-[#575c74] text-[12px] w-[238.75px]">
        <p className="leading-[normal]">Available balance: 12.2 Gram</p>
      </div>
    </div>
  );
}

function InactiveRadio() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="inactive-radio">
      <div className="absolute inset-[-4%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.6 21.6">
          <g id="inactive-radio">
            <circle cx="10.8" cy="10.8" id="in-active" r="10" stroke="var(--stroke-0, #878A9C)" strokeWidth="1.6" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function RadioSelection() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="radio selection">
      <InactiveRadio />
    </div>
  );
}

function Images3() {
  return (
    <div className="col-1 grid-cols-[max-content] grid-rows-[max-content] inline-grid ml-[9px] mt-[9px] place-items-start relative row-1" data-name="Images">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[36px]" data-name="Silver-metal">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgSilverMetal} />
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="col-1 ml-0 mt-0 relative row-1 size-[54px]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 54">
          <circle cx="27" cy="27" fill="var(--fill-0, #FFFAEF)" id="Ellipse 1552" r="27" />
        </svg>
      </div>
      <Images3 />
    </div>
  );
}

function Images2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Images">
      <Group4 />
    </div>
  );
}

function CaptionText1() {
  return (
    <div className="[word-break:break-word] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Caption-text">
      <div className="col-1 flex flex-col font-['Montserrat:SemiBold',sans-serif] font-semibold justify-center ml-0 mt-0 relative row-1 text-[#040f30] text-[16px] w-[54.452px]">
        <p className="leading-[normal]">Silver</p>
      </div>
      <div className="col-1 flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center ml-0 mt-[26px] relative row-1 text-[#575c74] text-[12px] w-[238.75px]">
        <p className="leading-[normal]">Available balance: 0</p>
      </div>
    </div>
  );
}

function InactiveRadio1() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="inactive-radio">
      <div className="absolute inset-[-4%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21.6 21.6">
          <g id="inactive-radio">
            <circle cx="10.8" cy="10.8" id="in-active" r="10" stroke="var(--stroke-0, #878A9C)" strokeWidth="1.6" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function RadioSelection1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0" data-name="radio selection">
      <InactiveRadio1 />
    </div>
  );
}

function EnterQantity({ className }: { className?: string }) {
  return (
    <div className={className || "absolute bg-white content-stretch drop-shadow-[0px_1px_8px_rgba(0,0,0,0.08)] flex flex-col gap-[10px] items-start justify-center left-[24px] px-[16px] py-[20px] rounded-[4px] top-[500px]"} data-name="enter-qantity">
      <div aria-hidden className="absolute border border-[#eeeded] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[12px] text-black whitespace-nowrap">
        <p className="leading-[normal]">Enter Quantity (Gram)</p>
      </div>
      <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#363157] text-[22px] whitespace-nowrap">
        <p className="leading-[normal]">0</p>
      </div>
      <div className="h-0 relative shrink-0 w-[344.001px]">
        <div className="absolute inset-[-0.6px_-0.17%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 345.201 1.2">
            <path d="M0.6 0.6H344.601" id="Line 678" stroke="var(--stroke-0, #BEBEBE)" strokeLinecap="round" strokeWidth="1.2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function Component3ReedemMetal() {
  return (
    <div className="bg-white relative size-full" data-name="3_Reedem_metal">
      <div className="-translate-x-1/2 -translate-y-1/2 absolute h-[21px] left-[calc(50%-0.5px)] top-[calc(50%-433.5px)] w-[419px]" data-name="bar">
        <p className="[word-break:break-word] absolute font-['Montserrat:Bold',sans-serif] font-bold inset-[0_44.63%_28.57%_44.39%] leading-[normal] text-[12px] text-black text-center tracking-[-0.3px] whitespace-nowrap">9:41 AM</p>
        <p className="[word-break:break-word] absolute font-['Montserrat:Medium',sans-serif] font-medium inset-[0_81.62%_23.81%_10.26%] leading-[normal] text-[13px] text-black text-center tracking-[-0.3px] whitespace-nowrap">Airtel</p>
        <Battery />
        <div className="absolute inset-[14.29%_11.42%_33.33%_84.83%]" data-name="Wifi">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.6826 11">
            <path d={svgPaths.p1aaed600} fill="var(--fill-0, black)" id="Wifi" />
          </svg>
        </div>
        <div className="absolute inset-[9.52%_92.12%_32.05%_3.1%]" data-name="Cellular Connection">
          <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 12.2695">
            <path d={svgPaths.p27457080} fill="var(--fill-0, black)" id="Cellular Connection" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[70px] left-0 top-[26px] w-[428px]" data-name="6 back_navigation">
        <div className="absolute bg-white inset-0 shadow-[0px_4px_6px_0px_rgba(0,0,0,0.05)]" />
        <Group />
      </div>
      <Frame />
      <div className="-translate-y-1/2 [word-break:break-word] absolute flex flex-col font-['Montserrat:Bold',sans-serif] font-bold justify-center leading-[0] left-[24px] text-[#363157] text-[18px] top-[221px] whitespace-nowrap">
        <p className="leading-[normal]">Select Metal</p>
      </div>
      <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_8px_rgba(0,0,0,0.08)] flex items-center justify-between left-[24px] p-[20px] rounded-[4px] top-[252px] w-[380px]" data-name="select-metal-card">
        <div aria-hidden className="absolute border border-[#eeeded] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <Images />
        <CaptionText />
        <RadioSelection />
      </div>
      <div className="absolute bg-white content-stretch drop-shadow-[0px_1px_8px_rgba(0,0,0,0.08)] flex items-center justify-between left-[24px] p-[20px] rounded-[4px] top-[376px] w-[380px]" data-name="select-metal-card">
        <div aria-hidden className="absolute border border-[#eeeded] border-solid inset-0 pointer-events-none rounded-[4px]" />
        <Images2 />
        <CaptionText1 />
        <RadioSelection1 />
      </div>
      <div className="absolute bg-[#e4e4e4] bottom-0 content-stretch flex items-center justify-center left-0 overflow-clip px-[8px] py-[18px] w-[428px]" data-name="button-primary">
        <div className="[word-break:break-word] flex flex-col font-['Montserrat:Medium',sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#8e8e8e] text-[18px] text-center whitespace-nowrap">
          <p className="leading-[normal]">Convert</p>
        </div>
      </div>
      <EnterQantity />
    </div>
  );
}