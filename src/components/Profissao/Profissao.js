import React from "react";
import styles from "../../App.module.css";
import CardExperiencia from "./CardExperiencia";
import profissaoStyles from "./Profissao.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/fontawesome-free-solid'

import fotoPrognum from "../../img/prognum.jpeg";
import fotoLMDC from "../../img/lmdc.jpeg";
import fotoFiocruz from "../../img/fiocruz.jpg";
import fotoAFR from "../../img/afr.png";
import fotoCNPQ from "../../img/cnpq.png";
import fotoPrime from "../../img/primeup.png";

class Profissao extends React.Component {
    render () {
        return (
            <div id="profissao" className={styles.whiteStyle}>
                <h1>Experiências Profissionais</h1>
                <div className={profissaoStyles.container}>
                    <CardExperiencia
                        foto={fotoPrognum}
                        empresa="Prognum"
                        cargo="Analista"
                        inicio="Jun-2019"
                        fim="Jun-2020"
                        descricao="Lorem Ipsum"
                    />

                    <CardExperiencia
                        foto={fotoLMDC}
                        empresa="LMDC"
                        cargo="Desenvolvedor Mobile (React Native)"
                        inicio="Jun-2019"
                        fim="Jun-2020"
                        descricao="Lorem Ipsum"
                    />

                    <CardExperiencia
                        foto={fotoFiocruz}
                        empresa="Fiocruz"
                        cargo="Cientista de Dados"
                        inicio="Jun-2019"
                        fim="Jun-2020"
                        descricao="Lorem Ipsum"
                    />

                    <CardExperiencia
                        foto={fotoAFR}
                        empresa="Associação Fluminense de Reabilitação - AFR"
                        cargo="Cientista de Dados"
                        inicio="Jan-2022"
                        fim="Fev-2023"
                        descricao="Lorem Ipsum"
                    />

                    <CardExperiencia
                        foto={fotoPrime}
                        empresa="PrimeUp"
                        cargo="Analista de Segurança de Dados"
                        inicio="Jan-2022"
                        fim="Fev-2023"
                        descricao="Lorem Ipsum"
                    />

                    <CardExperiencia
                        foto={fotoCNPQ}
                        empresa="Conselho Nacional de Desenvolvimento Científico e Tecnológico"
                        cargo="Cientista de Dados"
                        inicio="Mar-2023"
                        fim="~"
                        descricao="Lorem Ipsum"
                    />                    

                </div>
                <div className={styles.arrowDownDiv}>
                    <a href="#projetos" className={styles.arrowDown}>
                        <FontAwesomeIcon icon={faArrowDown} />
                    </a>
                </div>
            </div>
    )};
}

export default Profissao;