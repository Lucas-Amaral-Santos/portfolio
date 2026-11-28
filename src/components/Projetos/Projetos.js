import React from "react";
import styles from "../../App.module.css";
import CardProjeto from './CardProjeto';
import projetoStyle from './Projetos.module.css';
import projetos from '../../data/projetos';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/fontawesome-free-solid'

class Projetos extends React.Component {
    render () {
        return (
            <div id="projetos" className={styles.blackStyle}>
                <h1>Projetos</h1>
                <p className={projetoStyle.intro}>Clique em um projeto para ver os detalhes, as telas e o código.</p>
                <div className={projetoStyle.container}>
                    {projetos.map((p) => (
                        <CardProjeto
                            key={p.slug}
                            slug={p.slug}
                            icon={p.icone}
                            projeto={p.titulo}
                        />
                    ))}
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
