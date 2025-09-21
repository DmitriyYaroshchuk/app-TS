import type {JSX} from "react";
import ReactLogo from './../../../assets/img/react.svg';
import styles from './logo.module.scss';

function Logo() : JSX.Element {
    return (
        <a href="https://react.dev" target="_blank">
            <img src={ReactLogo} className={`${styles.logo} ${styles.react}`} alt="React logo"/>
        </a>
    )
}
export default Logo;