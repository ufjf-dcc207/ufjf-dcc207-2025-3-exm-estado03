import { createContext } from "react";
import type { PacoteActionType } from "./PacoteReducer";

export const PacoteDispatchContext = createContext<React.Dispatch<PacoteActionType> | null>(null);