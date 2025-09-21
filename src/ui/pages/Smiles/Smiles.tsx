import {type JSX, useEffect} from "react";
import {useAppDispatch, useAppSelector} from "../../../enigne/init/store.ts";
import {clearResults, defineWinner, voteSmile} from "../../../enigne/config/smilesSlice.ts";
import {getSmiles, saveSmile} from "../../../enigne/thunks/smilesThunk.ts";
import {STORAGE_KEY} from "../../../enigne/helpers/utils.ts";
import Button from "../../components/Button/Button.tsx";
import Winner from "../../components/Winner/Winner.tsx";
import SmileButton from "../../components/SmileButton/SmileButton.tsx";
import styles from './smiles.module.scss';

function Smiles(): JSX.Element {
    const dispatch = useAppDispatch();
    const smiles = useAppSelector(state => state.smilesReducer.smiles);

    const handleVote = (id: string): void => {
        dispatch(voteSmile(id));
        dispatch(saveSmile(STORAGE_KEY));
    };

    const handleDefineWinner = (): void => {
        dispatch(defineWinner());
        dispatch(saveSmile(STORAGE_KEY));
    };

    const handleClearResults = (): void => {
        dispatch(clearResults());
        dispatch(saveSmile(STORAGE_KEY));
    };

    useEffect((): void => {
        dispatch(getSmiles(STORAGE_KEY));
    }, [dispatch]);

    return (
        <>
            <ul className={styles.smileList}>
                {smiles.map((smile) => (
                    <li className={styles.smileItem} key={smile.id}>
                        <SmileButton smile={smile} onClick={() => handleVote(smile.id)} />
                        <span className={styles.count}>{smile.count}</span>
                    </li>
                ))}
            </ul>
            <div className={styles.buttonContainer}>
                <Button
                    baseClass="btn"
                    cssClass={`${styles.button} ${styles.buttonCheckWinner}`}
                    text="Define winner"
                    type="button"
                    onClick={handleDefineWinner}
                />
                <Button
                    baseClass="btn"
                    cssClass={`${styles.button} ${styles.buttonClear}`}
                    text="Clear"
                    type="button"
                    onClick={handleClearResults}
                />
            </div>
            <Winner />
        </>
    );
}


export default Smiles;