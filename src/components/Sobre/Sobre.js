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
                    <p>Meu nome é Lucas Amaral! Atualmente com 25 anos!</p>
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