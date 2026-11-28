import React from "react";
// import styles from "./Educacao.module.css"
import styles from "../../App.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/fontawesome-free-solid'
import educacaoStyle from './Educacao.module.css'
import CardInstituicao from "./CardInstituicao";

import fotoIFF from '../../img/iff.png'
import fotoUFF from '../../img/uff.png'


class Educacao extends React.Component {

    render () {
        return (
            <div id="educacao" className={styles.blackStyle}>
                <h1>Educação</h1>
                <div className={educacaoStyle.container}>

                    <CardInstituicao 
                        foto={fotoIFF} 
                        instituicao="Instituto Federal Fluminense - IFF" 
                        campus="Campus Cabo Frio"
                        grau="Ensino Médio"
                        curso="Ensino Médio"
                        inicio={2013}
                        fim={2016}
                    />

                    <CardInstituicao 
                        foto={fotoUFF} 
                        instituicao="Universidade Federal Fluminense - UFF" 
                        campus="Praia Vermelha - Niterói"
                        grau="Ensino Superior (3º Grau)"
                        curso="Graduação em Ciência da Computação"
                        inicio={2018}
                        fim={2022}
                    />

                    <CardInstituicao 
                        foto={fotoUFF} 
                        instituicao="Universidade Federal Fluminense - UFF" 
                        campus="Praia Vermelha - Niterói"
                        grau="Pós Graduação (4º Grau)"
                        curso="Mestrado em Ciência da Computação (bolsista CNPq)"
                        inicio={2023}
                        fim={2025}
                    />

                    <CardInstituicao 
                        foto={fotoUFF} 
                        instituicao="Universidade Federal Fluminense - UFF" 
                        campus="Praia Vermelha - Niterói"
                        curso="Doutorado em Ciência da Computação"
                        inicio={2026}
                        fim="atual"
                    />

                </div>
                <div className={styles.arrowDownDiv}>
                    <a href="#profissao" className={styles.arrowDown}>
                        <FontAwesomeIcon icon={faArrowDown} />
                    </a>
                </div>
            </div>
        )};
}

export default Educacao;