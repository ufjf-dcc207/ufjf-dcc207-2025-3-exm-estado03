import { useState, type ActionDispatch } from "react";
import "./ListaDePacotes.css"
import type { PacoteType } from "./Pacote"
import Pacote from "./Pacote";
import type { PacoteActionType } from "./PacoteReducer";
type ListaDePacotesProps = {
    pacotes: Array<PacoteType>;
    dispacher: ActionDispatch<[PacoteActionType]>;
}
type PacoteCampos = "peso" | "largura" | "altura" | "profundidade";
export default function ListaDePacotes({ pacotes, dispacher }: ListaDePacotesProps) {
    const [ordenacao, setOrdenacao] = useState<PacoteCampos>('peso');
    function mudaOrdenacao(event: React.ChangeEvent<HTMLSelectElement>) {
        setOrdenacao(event.target.value as PacoteCampos);
    }
    return <div>
        <select onChange={mudaOrdenacao} >
            <option value="peso">Peso</option>
            <option value="largura">Largura</option>
            <option value="altura">Altura</option>
            <option value="profundidade">Profundidade</option>
        </select>
        <dl>

            {pacotes
                .sort((a, b) => a[ordenacao] - b[ordenacao])
                .map(pacote =>
                    <Pacote
                        key={pacote.id}
                        pacote={pacote}
                        onExcluir={() => { dispacher({ type: "exclui", id: pacote.id }) }}
                    />
                )}
        </dl>
    </div>
}