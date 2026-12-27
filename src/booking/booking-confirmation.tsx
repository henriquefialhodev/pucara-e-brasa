import { useEffect, useRef } from "react";
import { Button } from "../components/button-link";
import { LogoSymbol } from "../components/logo";
import type { Content } from "../content/types";

type BookingConfirmationProps = {
  title: string;
  content: Content["bookingForm"]["confirmation"];
  onChangeRequest: () => void;
};

export function BookingConfirmation({
  title,
  content,
  onChangeRequest,
}: BookingConfirmationProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  // The form was much taller. Without this, a phone would be left on another
  // section, and a screen reader on a button that no longer exists.
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
    titleRef.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div className="flex min-h-100 flex-col items-start justify-center gap-5">
      <LogoSymbol
        className="h-21 w-22"
        // The box around the form sets a delay of its own.
        flameClassName="[--delay:0s]"
      />
      <h3
        ref={titleRef}
        tabIndex={-1}
        className="font-display text-notice font-medium text-clay lining-nums outline-none"
      >
        {title}
      </h3>
      <p>{content.text}</p>
      <Button type="button" look="second" onClick={onChangeRequest}>
        {content.change}
      </Button>
    </div>
  );
}
