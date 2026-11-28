import React from 'react';
import projetoStyle from './Projetos.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


class CardExperiencia extends React.Component {

    render() {
        return (
            <div className={projetoStyle.card}>
                <div className={projetoStyle.fotoDiv}>
                    <FontAwesomeIcon icon={this.props.icon} className={projetoStyle.projetoIcon} size="10x" />
                </div>
                <div className={projetoStyle.textoCard}>
                    <span>{this.props.projeto}</span>
                </div>
            </div>
        );
    }
}

export default CardExperiencia;