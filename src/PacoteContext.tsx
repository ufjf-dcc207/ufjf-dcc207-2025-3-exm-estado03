import { createContext, useReducer, type ReactNode } from "react";
import { pacoteReducer, type PacoteActionType } from "./PacoteReducer";
import type { PacoteType } from "./Pacote";


const data: Array<PacoteType> = [
    {
        id: '9281d08a-7978-40ad-9ae3-d6659a503ef3',
        largura: 10,
        profundidade: 20,
        altura: 30,
        peso: 6
    },
    {
        id: 'b303bc37-46ca-45a8-9a24-9c046731b849',
        largura: 30,
        profundidade: 40,
        altura: 20,
        peso: 5
    },

];

export const PacotesContext = createContext<Array<PacoteType> | null>(null);

export const PacoteDispatchContext = createContext<React.Dispatch<PacoteActionType> | null>(null);

type PacoteProviderProps = {
    children: ReactNode;
}
export default function PacoteProvider({ children }: PacoteProviderProps) {
    const [pacotes, dispacher] = useReducer(pacoteReducer, data);

    return (<PacotesContext value={pacotes}>
        <PacoteDispatchContext value={dispacher}>
            {children}
        </PacoteDispatchContext>
    </PacotesContext>)
}