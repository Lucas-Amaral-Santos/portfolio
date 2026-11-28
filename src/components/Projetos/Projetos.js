import React from "react";
import "../../App.module.css";
import styles from "../../App.module.css";
import CardProjeto from './CardProjeto';
import projetoStyle from './Projetos.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown, faShoppingCart, faMobile, faChartLine } from '@fortawesome/fontawesome-free-solid'

class Projetos extends React.Component {
    render () {
        return (
            <div id="projetos" className={styles.blackStyle}>
                <h1>Projetos</h1>
                <div className={projetoStyle.container}>
                    <CardProjeto
                        icon={faShoppingCart}
                        projeto="Ecommerce"
                    />

                    <CardProjeto
                        icon={faMobile}
                        projeto="Aplicativo Móvel"
                    />

                    <CardProjeto
                    icon={faChartLine}
                        projeto="Cientista de Dados"
                    />
                </div>
                <div className={styles.arrowDownDiv}>
                    <a href="#contato" className={styles.arrowDown}>
                        <FontAwesomeIcon icon={faArrowDown} />
                    </a>
                </div>
            </div>
    )};
}

export default Projetos;