import { createContext } from "react";
import type { PacoteActionType } from "./PacoteReducer";
import type { PacoteType } from "./Pacote";

export const PacotesContext = createContext<Array<PacoteType> | null>(null);

export const PacoteDispatchContext = createContext<React.Dispatch<PacoteActionType> | null>(null);