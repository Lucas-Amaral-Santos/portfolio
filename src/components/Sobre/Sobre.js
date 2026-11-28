import React from "react";
import foto from '../../img/foto.jpg'
import sobreStyles from "./Sobre.module.css"
import styles from "../../App.module.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/fontawesome-free-solid'

class Sobre extends React.Component {

    render () {
        return (
            <div id="sobre" className={styles.whiteStyle}>
                <div className={sobreStyles.tituloDiv}>
                    <h1 className={sobreStyles.titulo}>Sobre mim</h1>
                </div>
                
                <div className={sobreStyles.fotoDiv}>
                    <img src={foto} className={sobreStyles.foto} alt="Foto" />
                </div>
                <div className={sobreStyles.texto}>
                    <p><b>Lucas Amaral</b> · Python Backend &amp; Data Engineer · Pesquisador em Computação Quântica</p>
                    <p>Desenvolvo sistemas em produção desde 2019: aplicações web em Django e Flask, pipelines de dados em Azure e AWS, e modelos de machine learning. Hoje faço doutorado em Ciência da Computação na UFF, pesquisando algoritmos quânticos, e mantenho os sistemas internos da AFR, uma organização de saúde com cerca de 7 mil pacientes.</p>
                    <p>Disponível para trabalho remoto, em tempo integral ou meio período.</p>
                </div>
                <div className={styles.arrowDownDiv}>
                    <a href="#educacao" className={styles.arrowDown}>
                        <FontAwesomeIcon icon={faArrowDown} />
                    </a>
                </div>
            </div>
        )};
}

export default Sobre;