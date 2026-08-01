type SelectedProps = {
    nome: string,
    onClose: () => void;
}

export function MovieModal(props: SelectedProps)
{
    return(
        <div className="modal-overlay" onClick={props.onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <p>Filme selecionado: {props.nome}</p>
                <button className="modal-button" onClick={props.onClose}>Fechar</button>
            </div>
        </div>
    );
}