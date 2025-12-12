import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import gsap from "gsap";

function StackPage() {
  const [leftStack, setLeftStack] = useState<string[]>(["4", "3", "2", "1"]);
  const [middleStack, setMiddleStack] = useState<string[]>([]);
  const [rightStack, setRightStack] = useState<string[]>([]);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const leftStackRef = useRef<HTMLDivElement>(null);
  const middleStackRef = useRef<HTMLDivElement>(null);
  const rightStackRef = useRef<HTMLDivElement>(null);

  const push = () => {
    if (leftStack.length === 0 || isAnimating) return;
    setIsAnimating(true);

    const item = leftStack[leftStack.length - 1];
    const animatingElement = leftStackRef.current
      ?.lastElementChild as HTMLElement;

    if (!animatingElement || !middleStackRef.current) {
      setIsAnimating(false);
      return;
    }

    const leftRect = leftStackRef.current!.getBoundingClientRect();
    const middleRect = middleStackRef.current.getBoundingClientRect();
    const deltaX = middleRect.left - leftRect.left;
    const deltaY = -100;

    gsap
      .timeline()
      .to(animatingElement, {
        y: deltaY,
        x: deltaX / 2,
        scale: 1.1,
        duration: 0.3,
        ease: "power2.out",
      })
      .to(animatingElement, {
        y: 0,
        x: deltaX,
        scale: 1,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setLeftStack((prev) => prev.slice(0, -1));
          setMiddleStack((prev) => [...prev, item]);
          setIsAnimating(false);
        },
      });
  };

  const pop = () => {
    if (middleStack.length === 0 || isAnimating) return;
    setIsAnimating(true);

    const item = middleStack[middleStack.length - 1];
    const animatingElement = middleStackRef.current
      ?.lastElementChild as HTMLElement;

    if (!animatingElement || !rightStackRef.current) {
      setIsAnimating(false);
      return;
    }

    const middleRect = middleStackRef.current!.getBoundingClientRect();
    const rightRect = rightStackRef.current.getBoundingClientRect();
    const deltaX = rightRect.left - middleRect.left;
    const deltaY = -100;

    gsap
      .timeline()
      .to(animatingElement, {
        y: deltaY,
        x: deltaX / 2,
        scale: 1.1,
        duration: 0.3,
        ease: "power2.out",
      })
      .to(animatingElement, {
        y: 0,
        x: deltaX,
        scale: 1,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setMiddleStack((prev) => prev.slice(0, -1));
          setRightStack((prev) => [...prev, item]);
          setIsAnimating(false);
        },
      });
  };

  const reset = () => {
    if (isAnimating) return;
    setLeftStack(["4", "3", "2", "1"]);
    setMiddleStack([]);
    setRightStack([]);
  };

  const renderStack = (
    stack: string[],
    stackName: "left" | "middle" | "right",
    ref: React.RefObject<HTMLDivElement | null>
  ) => {
    return (
      <div className="flex flex-col items-center">
        {/* Curved Arrow */}
        <div className="mb-2 h-12 flex items-center justify-center">
          {stackName === "left" && stack.length > 0 && (
            <svg
              width="40"
              height="48"
              viewBox="0 0 40 48"
              className="text-primary"
            >
              <path
                d="M 5 5 Q 5 20, 20 20 L 20 35"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M 15 30 L 20 35 L 25 30"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
        {/* Stack Container */}
        <div
          ref={ref}
          className="border-2 border-primary rounded-lg h-64 w-20 flex flex-col-reverse items-center justify-start p-2 gap-1.5 bg-background shadow-sm relative"
        >
          {stack.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <span className="text-xs text-muted-foreground/50">empty</span>
            </div>
          ) : (
            stack.map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="bg-primary text-primary-foreground py-2 px-2 rounded shadow-md w-full text-center font-bold text-lg"
              >
                {item}
              </div>
            ))
          )}
        </div>

        {/* Label */}
        <div className="mt-3">
          <span className="text-sm font-medium text-foreground">
            {stackName === "left" && "Stack A"}
            {stackName === "middle" && "Stack B"}
            {stackName === "right" && "Stack C"}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-background p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full">
        <h1 className="text-4xl font-bold text-foreground mb-8 text-center">
          Stack Visualizer
        </h1>

        {/* Three Stacks */}
        <div className="flex justify-center items-end gap-8 mb-8">
          {renderStack(leftStack, "left", leftStackRef)}
          {renderStack(middleStack, "middle", middleStackRef)}
          {renderStack(rightStack, "right", rightStackRef)}
        </div>

        {/* Control Buttons */}
        <div className="flex justify-center gap-4">
          <Button
            onClick={push}
            disabled={leftStack.length === 0 || isAnimating}
            size="lg"
            className="w-32"
          >
            Push
          </Button>
          <Button
            onClick={pop}
            disabled={middleStack.length === 0 || isAnimating}
            variant="destructive"
            size="lg"
            className="w-32"
          >
            Pop
          </Button>
          <Button
            onClick={reset}
            disabled={isAnimating}
            variant="outline"
            size="lg"
            className="w-32"
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

export default StackPage;
