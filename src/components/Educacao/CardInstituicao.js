import React from 'react';
import educacaoStyles from "../../components/Educacao/Educacao.module.css"

class CardInstituicao extends React.Component {

    render() {
        return (
            <div className={educacaoStyles.card}>
                <div className={educacaoStyles.fotoDiv}>
                    <img src={this.props.foto} className={educacaoStyles.foto} alt="Foto" />
                </div>
                <span>{this.props.instituicao}</span>
                <span><i>{this.props.campus}</i></span>
                {this.props.curso ? 
                <span>{this.props.curso}</span> : ""}
                <span>{this.props.inicio} - {this.props.fim}</span>
            </div>
        );
    };
}

export default CardInstituicao;