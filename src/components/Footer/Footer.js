import React from "react";
import styles from "./Footer.module.css"


class Footer extends React.Component {

    render () {
        return (
            <div className={styles.footer}>
                <p>© 2026 Lucas Amaral · Feito em React · <a href="https://github.com/Lucas-Amaral-Santos/portfolio" style={{color: "inherit"}}>código-fonte</a></p>
            </div>
    )};
}

export default Footer;