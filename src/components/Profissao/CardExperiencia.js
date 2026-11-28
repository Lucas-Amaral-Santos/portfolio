import React from 'react';
import profissaoStyles from "./Profissao.module.css";

class CardExperiencia extends React.Component {

    render () {
        return (
            <div className={profissaoStyles.card}>
                <div className={profissaoStyles.fotoDiv}>
                    <img src={this.props.foto} alt="Foto" className={profissaoStyles.foto} />
                </div>
                <div className={profissaoStyles.textoCard}>
                    <span>{this.props.empresa}</span>
                    <span><i>{this.props.cargo}</i></span>
                    <span>{this.props.inicio} - {this.props.fim}</span>
                    <div>
                        <span>
                            {this.props.descricao}
                        </span>
                    </div>
                </div>
            </div>
        );
    }
}

export default CardExperiencia;