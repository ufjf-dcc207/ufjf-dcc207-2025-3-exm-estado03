import type { PacoteType } from "./Pacote";


export type PacoteActionType = PacoteActionExcluir|PacoteActionEditar;

type PacoteActionExcluir = {
    type: "exclui";
    id: string;
}
type PacoteActionEditar = {
    type: "edita";
    id: string;
    novoPacote: PacoteType;
}

export function pacoteReducer(state: Array<PacoteType>, action: PacoteActionType) {
    switch (action.type) {
        case "exclui":
            return excluiPacote(state, action.id);
        case "edita":
            return editaPacote(state, action.id, action.novoPacote);
    }
    return state;

}

function excluiPacote(state: Array<PacoteType>, id: string) {
    return state.filter(pacote => pacote.id !== id);
}

function editaPacote(state: Array<PacoteType>, id: string, novoPacote:PacoteType){
    const newState = state.map(p=>{
        if(p.id === id){
            return novoPacote
        } else {
            return p;
        }
    })
    return newState;
}