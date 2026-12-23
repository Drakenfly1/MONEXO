import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";
import { billing } from "../models/finance";
export function usePricing() {
  const [choice, set] = useState(0),
    dialog = useRef<HTMLDialogElement>(null),
    go = useNavigate();
  return {
    choice,
    set,
    dialog,
    confirmPlan: () => {
      billing.checkout(choice);
      go("/app");
    },
  };
}
