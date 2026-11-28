import React from "react";
import styles from "../../App.module.css";
import contatoStyles from "./Contato.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHome, faEnvelope, faFilePdf, faExternalLinkAlt } from '@fortawesome/fontawesome-free-solid'

class Contato extends React.Component {
    render () {
        return (
            <div id="contato" className={styles.whiteStyle}>
                <h1>Contato</h1>
                <div className={contatoStyles.links}>
                    <a href="mailto:amarallucas@id.uff.br"><FontAwesomeIcon icon={faEnvelope} /> amarallucas@id.uff.br</a>
                    <a href="https://www.linkedin.com/in/lucas-amaral-076375164" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faExternalLinkAlt} /> LinkedIn</a>
                    <a href="https://github.com/Lucas-Amaral-Santos" target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faExternalLinkAlt} /> GitHub</a>
                    <a href={`${process.env.PUBLIC_URL}/Lucas_Amaral_CV_EN.pdf`} target="_blank" rel="noreferrer"><FontAwesomeIcon icon={faFilePdf} /> Currículo (PDF, inglês)</a>
                </div>

                <div className={styles.arrowDownDiv}>
                    <a href="#sobre" className={styles.arrowDown}>
                        <FontAwesomeIcon icon={faHome} />
                    </a>
                </div>
            </div>
    )};
}

export default Contato;
