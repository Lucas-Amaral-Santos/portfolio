import React from 'react';
import projetoStyle from './Projetos.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'


class CardProjeto extends React.Component {

    render() {
        return (
            <a href={`#/projeto/${this.props.slug}`} className={projetoStyle.cardLink}>
                <div className={projetoStyle.card}>
                    <div className={projetoStyle.fotoDiv}>
                        <FontAwesomeIcon icon={this.props.icon} className={projetoStyle.projetoIcon} size="6x" />
                    </div>
                    <div className={projetoStyle.textoCard}>
                        <span>{this.props.projeto}</span>
                    </div>
                </div>
            </a>
        );
    }
}

export default CardProjeto;
