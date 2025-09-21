import type {JSX} from "react";
import Logo from "../Logo/Logo.tsx";
import {Link} from "react-router";
import style from './footer.module.scss';

function Footer() : JSX.Element {
    return (
        <footer className={style.footer}>
            <Logo/>
            <ul>
                <li>Номер телефона: <Link type="a" to="tel:+123123123">+123123123</Link></li>
                <li>Email: <Link type="a" to="mailto: someone@example.com">someone@example.com</Link></li>
            </ul>
        </footer>
    );
}
export default Footer;