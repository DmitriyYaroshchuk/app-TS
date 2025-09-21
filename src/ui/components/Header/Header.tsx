import type {JSX} from "react";
import Logo from "../Logo/Logo.tsx";
import {NavLink} from "react-router";
import {links} from "../../../enigne/helpers/routers.ts";
import styles from "./Header.module.scss";

function Header() : JSX.Element {
    return (
        <header className={styles.header}>
            <Logo/>
            <ul className={styles.header__list}>
                <li><NavLink to={links.home}>Home</NavLink></li>
                <li><NavLink to={links.smiles}>Smiles</NavLink></li>
                <li><NavLink to={links.time}>Time</NavLink></li>
                <li><NavLink to={links.timer}>Timer</NavLink></li>
                <li><NavLink to={links.todo}>ToDos</NavLink></li>

            </ul>
        </header>
    )
}

export default Header;