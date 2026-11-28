import React from "react";
import styles from "../../App.module.css";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHome } from '@fortawesome/fontawesome-free-solid'

class Contato extends React.Component {
    render () {
        return (
            <div id="contato" className={styles.whiteStyle}>
                <h1>Contato</h1>


                <div className={styles.arrowDownDiv}>
                    <a href="/#" className={styles.arrowDown}>
                        <FontAwesomeIcon icon={faHome} />
                    </a>
                </div>
            </div>
    )};
}

export default Contato;