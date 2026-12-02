import ImportedNavigation from "../../imports/Div-3";

export function ADITILogo({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`block h-[57px] w-[120px] overflow-hidden ${
        light ? "brightness-0 invert" : ""
      }`}
    >
      <span className="block h-[81px] w-[1920px] -translate-x-[72px] -translate-y-[12px]">
        <ImportedNavigation />
      </span>
    </span>
  );
}
