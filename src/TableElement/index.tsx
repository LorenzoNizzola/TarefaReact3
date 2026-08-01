import { useState} from "react";

type MovieProps = {
    id: number,
    nome: string,
    genero: string,
    imagem: string,
    checked: boolean,
    onSelectMovie: (nome: string, isChecked: boolean) => void;
}

export function TableElement(props: MovieProps)
{
    const[selected, setSelected] = useState(props.checked);
    const checkboxClicked = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {checked} = event.target;
        setSelected(checked);
        props.onSelectMovie(props.nome, checked);
    };

    return(
        <tr>
            <td>{props.id}</td>
            <td><img src={props.imagem} alt={`Cartaz do filme: ${props.nome}`}/></td>
            <td>{props.nome}
                <input type="checkbox" className="checkbox" checked={selected} onChange={checkboxClicked} />
            </td>
            <td>{props.genero}</td>
        </tr>
    );
}