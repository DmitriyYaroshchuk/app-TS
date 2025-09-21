import {useAppSelector} from "../../../enigne/init/store.ts";
import type {JSX} from "react";
import styles from './winner.module.scss';

function Winner() : JSX.Element {
    const winner = useAppSelector(state => state.smilesReducer.winner);
    return (
        <div className={styles.winner}>
            {
                winner ? (
                    <div className={styles.animatePop}>
                        🎉 Победитель: <span className={styles.winner__emoji}>{winner.smile}</span>
                    </div>
                ) : <div>Пока никто не победил 😅</div>
            }
        </div>
    )
}
export default Winner;