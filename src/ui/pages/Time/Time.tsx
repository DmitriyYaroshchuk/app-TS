import {type JSX, useEffect} from "react";
import {updateRemainingTime} from "../../../enigne/thunks/timeThunk.ts";
import {useAppDispatch, useAppSelector} from "../../../enigne/init/store.ts";
import styles from './time.module.scss';
import TimerBlockTest from "../../components/TimerBlock/TimerBlockTest.tsx";

function Time() : JSX.Element {
    const time = useAppSelector(state => state.timeReducer.time);
    const dispatch = useAppDispatch();

    useEffect(() => {
        const intervalId = setInterval(() => {
            dispatch(updateRemainingTime());
        }, 1000);
        return () => clearInterval(intervalId);
    }, [dispatch]);
    return (
        <div className={styles.timer}>
            <TimerBlockTest text="hours" time={time.hours} animated={true}/>
            <TimerBlockTest text="minutes" time={time.minutes} animated={true}/>
            <TimerBlockTest text="seconds" time={time.seconds} animated={true}/>
        </div>
    )
}
export default Time;