import type {JSX} from "react";
import type {TypeButtonSmile} from "../../../enigne/helpers/types.ts";
import styles from './smileButton.module.scss';

function SmileButton(props : TypeButtonSmile) : JSX.Element {
    const { smile, onClick } = props;
    return <button className={styles.button__smile} onClick={onClick}>{smile.smile}</button>
}
export default SmileButton;