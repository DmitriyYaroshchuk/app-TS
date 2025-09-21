import {type JSX, useEffect, useRef} from "react";
import {useAppDispatch, useAppSelector} from "../../../enigne/init/store.ts";
import {resetTimer, startTimer, stopTimer, updateTimer} from "../../../enigne/config/timerSlice.ts";

import Button from "../../components/Button/Button.tsx";
import styles from './timer.module.scss';
import cx from 'classnames';
import TimerBlockTest from "../../components/TimerBlock/TimerBlockTest.tsx";

function Timer(): JSX.Element {
    const dispatch = useAppDispatch();
    const { time, timerResults, timerStatus } = useAppSelector(state => state.timerReducer);
    const { hours, minutes, seconds, milliseconds } = time;
    const intervalRef = useRef<number | null>(null);

    const handleStart = () => dispatch(startTimer());
    const handlePause = () => dispatch(timerStatus ? stopTimer() : startTimer());
    const handleStop = () => {
        dispatch(stopTimer());
        dispatch(resetTimer());
    };
    const handleRestart = () => {
        dispatch(resetTimer());
        dispatch(startTimer());
    };

    useEffect(() => {
        if (timerStatus) {
            intervalRef.current = setInterval(() => dispatch(updateTimer()), 10);
        } else if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }

        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
        };
    }, [timerStatus, dispatch]);

    return (
        <>
            <div className={styles.timer}>
                <TimerBlockTest text="Hours" cssClass="hours" time={hours} />
                <TimerBlockTest text="Minutes" cssClass="minutes" time={minutes} />
                <TimerBlockTest text="Seconds" cssClass="seconds" time={seconds} />
                <TimerBlockTest text="Milliseconds" cssClass="milliseconds" time={milliseconds} />
            </div>
            <div className={styles.buttons}>
                <Button cssClass={cx(styles.button, styles.start)} text="Start" onClick={handleStart} />
                <Button
                    cssClass={cx(styles.button, styles.pause)}
                    text={timerStatus ? 'Pause' : 'Continue'}
                    onClick={handlePause}
                />
                <Button cssClass={cx(styles.button, styles.stop)} text="Stop" onClick={handleStop} />
                <Button cssClass={cx(styles.button, styles.restart)} text="Restart" onClick={handleRestart} />
            </div>

            <div className={styles.resultsBlock}>
                {timerResults.length > 0 && (
                    <>
                        <h4>Results:</h4>
                        {timerResults.map((item, index) => (
                            <div key={item.hours + index}>
                                {String(item.hours).padStart(2, '0')}:
                                {String(item.minutes).padStart(2, '0')}:
                                {String(item.seconds).padStart(2, '0')}:
                                {String(Math.floor(item.milliseconds) / 10).padStart(2, '0')}
                            </div>
                        ))}
                    </>
                )}
            </div>
        </>
    );
}
export default Timer;
