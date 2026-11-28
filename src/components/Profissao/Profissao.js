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
import fotoPrime from "../../img/primeup.png";

class Profissao extends React.Component {
    render () {
        return (
            <div id="profissao" className={styles.whiteStyle}>
                <h1>Experiências Profissionais</h1>
                <div className={profissaoStyles.container}>
                    <CardExperiencia
                        foto={fotoAFR}
                        empresa="Associação Fluminense de Reabilitação - AFR"
                        cargo="Desenvolvedor de Software"
                        inicio="Fev-2022"
                        fim="atual"
                        descricao="Sistemas internos de saúde em Django e Flask: prontuário eletrônico, arquivo de prontuários e aplicação do departamento médico."
                    />

                    <CardExperiencia
                        foto={fotoPrime}
                        empresa="PrimeUp"
                        cargo="Analista de Segurança (estágio)"
                        inicio="Abr-2022"
                        fim="Nov-2022"
                        descricao="Integração de dados de plataformas offshore da Petrobras ao SIEM IBM QRadar via API, em time Scrum."
                    />

                    <CardExperiencia
                        foto={fotoFiocruz}
                        empresa="Fiocruz"
                        cargo="Engenheiro de Dados"
                        inicio="Jul-2021"
                        fim="Jul-2022"
                        descricao="Pipelines de ETL em Azure e AWS integrando dois laboratórios e uma maternidade em uma única base."
                    />

                    <CardExperiencia
                        foto={fotoLMDC}
                        empresa="LMDC - UFF / Petrobras"
                        cargo="Desenvolvedor Mobile (React Native)"
                        inicio="Dez-2020"
                        fim="Jun-2021"
                        descricao="Funcionalidades do aplicativo Nipce, feito para a Petrobras."
                    />

                    <CardExperiencia
                        foto={fotoPrognum}
                        empresa="Prognum"
                        cargo="Analista de Suporte e Sistemas"
                        inicio="Jun-2019"
                        fim="Jun-2021"
                        descricao="Correção de falhas em software de financiamento imobiliário e testes automatizados com Selenium."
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