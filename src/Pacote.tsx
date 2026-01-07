import type { ActionDispatch } from "react";
import "./Pacote.css"
import type { PacoteActionType } from "./PacoteReducer";

export type PacoteType = {
    id: string;
    largura: number;
    profundidade: number;
    altura: number;
    peso: number;
}

export type PacoteProps = {
    pacote: PacoteType;
    dispacher: ActionDispatch<[PacoteActionType]>;
}
export default function Pacote({ pacote, dispacher }: PacoteProps) {

    return (
        <div className="pacote">
            <dt>{pacote.id}</dt>
            <dd>
                <button onClick={()=>{dispacher({type: "exclui", id: pacote.id})}}>🗑</button>
                <button onClick={()=>{dispacher({type: "edita", id: pacote.id, novoPacote: {
                ...pacote, altura: 0, largura:0, profundidade:0
                }})}}>Zera</button>
            </dd>
            <dt>Largura (cm)</dt>
            <dd>{pacote.largura}</dd>
            <dt>Profundidade (cm)</dt>
            <dd>{pacote.profundidade}</dd>
            <dt>Altura (cm)</dt>
            <dd>{pacote.altura}</dd>
            <dt>Cubagem (m³)</dt>
            <dd>{
                400 *
                pacote.largura/100 *
                pacote.profundidade/100 *
                pacote.altura/100
            }</dd>
            <dt>Peso (Kg)</dt>
            <dd>{pacote.peso}</dd>
        </div>)
}