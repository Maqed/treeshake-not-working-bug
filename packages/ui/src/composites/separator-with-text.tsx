import { Separator } from "../components/separator";
import { cn } from "../lib/utils";
import { type ReactNode } from "react";

export function SeparatorWithText({
  text,
  containerClassName,
  lineClassName,
  textClassName,
}: {
  text: string | ReactNode;
  containerClassName?: string;
  lineClassName?: string;
  textClassName?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-center w-full",
        containerClassName
      )}
    >
      <Separator
        className={cn(
          "h-[1.5px] data-[orientation=horizontal]:w-auto flex-grow",
          lineClassName
        )}
      ></Separator>
      <span
        className={cn("px-3 font-novecento font-medium text-sm", textClassName)}
      >
        {text}
      </span>
      <Separator
        className={cn(
          "h-[1.5px] data-[orientation=horizontal]:w-auto flex-grow",
          lineClassName
        )}
      ></Separator>
    </div>
  );
}
