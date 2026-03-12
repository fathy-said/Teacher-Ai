import IconRocket from "@/assets/icons/icon-Rocket";
import IconBook from "@/assets/icons/icon-Book";
import IconHeart from "@/assets/icons/icon-Heart";
import IconStar from "@/assets/icons/icon-Star";
import IconPencil from "@/assets/icons/icon-Pencil";
import IconGraduationCap from "@/assets/icons/icon-GraduationCap";
// import IconGraduationCap from "@/assets/icons/icon-GraduationCap";

export function BackgroundDecorations() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden flex justify-center">
      {/* Container to restrict max width and anchor absolute positions similarly to Figma (1440x1024) */}
      <div className="relative w-full max-w-[1440px] h-full block">
        
        {/* 1. Rocket */}
        <div className="absolute left-[5%] bottom-[50%] w-[76px] h-[76px] opacity-15 animate-float">
          <div className="w-full h-full -rotate-12 [&>div]:w-full [&>div]:h-full">
            <IconRocket />
          </div>
        </div>

        {/* 2. Star */}
        <div className="absolute left-[18.8%] top-[15%] w-[76px] h-[76px] opacity-15 animate-float">
          <div className="w-full h-full -rotate-12 [&>div]:w-full [&>div]:h-full">
            <IconStar />
          </div>
        </div>

        {/* 3. Heart */}
        <div className="absolute right-[18.8%] top-[15%] w-[76px] h-[76px] opacity-15 animate-float-reverse">
          <div className="w-full h-full rotate-[15deg] [&>div]:w-full [&>div]:h-full">
            <IconHeart />
          </div>
        </div>

        {/* 4. Pencil / Vector */}
        <div className="absolute right-[5.8%] bottom-[50%] w-[64px] h-[64px] animate-float">
          <div className="w-full h-full rotate-12 [&>div]:w-full [&>div]:h-full">
            {/* Pencil SVG already has opacity="0.15" inside it, using standard logo color */}
            <IconPencil className="w-full h-full text-[#5531A8]" />
          </div>
        </div>

        {/* 5. Book */}
        <div className="absolute right-[1.8%] top-[calc(100%-100px)] w-[66px] h-[66px] opacity-15 animate-float-delayed">
          <div className="w-full h-full rotate-12 [&>div]:w-full [&>div]:h-full">
            <IconBook />
          </div>
        </div>

        {/* 6. Graduation Cap */}
        <div className="absolute left-[4%] top-[calc(100%-100px)] w-[76px] h-[76px] animate-float-delayed">
          <div className="w-full h-full -rotate-[15deg] [&>div]:w-full [&>div]:h-full">
            {/* Cap SVG already has opacity="0.15" inside it */}
            <IconGraduationCap className="w-full h-full text-[#5531A8]" />
          </div>
        </div>

      </div>
    </div>
  );
}
