import { useContext, useState } from "react";
import "./ListaDePacotes.css"
import Pacote from "./Pacote";
import { PacotesContext } from "./PacoteContext";

type PacoteCampos = "peso" | "largura" | "altura" | "profundidade";
export default function ListaDePacotes() {
    const [ordenacao, setOrdenacao] = useState<PacoteCampos>('peso');
    function mudaOrdenacao(event: React.ChangeEvent<HTMLSelectElement>) {
        setOrdenacao(event.target.value as PacoteCampos);
    }
    const pacotes = useContext(PacotesContext)!;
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
                    />
                )}
        </dl>
    </div>
}