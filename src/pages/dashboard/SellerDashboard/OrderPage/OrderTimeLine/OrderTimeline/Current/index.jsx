import { steps } from "../../data";

import CurrentX from "./CurrentX";

export default function Current({ activeColor, bg, border, cancelColor, currentStep, fg, isCancelled, status, successColor }) {
  return (
    steps.map((step, i) => {
      const done = !isCancelled && i < currentStep;
      const active = !isCancelled && i === currentStep - 1;
      const isLast = i === steps.length - 1;
    
      return (
        <CurrentX key={step} active={active} activeColor={activeColor} bg={bg} border={border} cancelColor={cancelColor} done={done} fg={fg} i={i} isCancelled={isCancelled} isLast={isLast} status={status} step={step} successColor={successColor} />
      );
    })
  );
}
