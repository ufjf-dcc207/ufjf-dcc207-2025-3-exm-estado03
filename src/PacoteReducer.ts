import type { PacoteType } from "./Pacote";


export type PacoteActionType = {
    type: "exclui";
    id: string;
}

export function pacoteReducer(state: Array<PacoteType>, action: PacoteActionType) {
    switch (action.type) {
        case "exclui":
            return excluiPacote(state, action.id);
    }
    return state;

}

function excluiPacote(state: Array<PacoteType>, id: string) {
    return state.filter(pacote => pacote.id !== id);
}

