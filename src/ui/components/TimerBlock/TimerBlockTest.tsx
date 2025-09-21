import type {JSX} from "react";
import styles from './timerBlock.module.scss'
import cx from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import type {TimerBlockTestProps} from "../../../enigne/helpers/types.ts";



function TimerBlockTest({ text, time, cssClass, animated = false } : TimerBlockTestProps) : JSX.Element {
    const customClass = cx(`${styles.time}`, {
        ...(cssClass && { [cssClass]: true }),
    });

    const formatTime = (time : number, cssClass? : string) : string => {
        const isMilliseconds = cssClass === 'milliseconds';
        const newTime = isMilliseconds ? Math.floor(time / 10) : time;
        return newTime.toString().padStart(2, '0');
    }
    const formattedTime = formatTime(time, cssClass);
    return (
        <div
            className={styles.timer__block}
            style={
                animated
                    ? {
                        perspective: 800,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                    }
                    : undefined
            }
        >
            {animated ? (
                <AnimatePresence mode="wait">
                    <motion.span
                        key={formattedTime}
                        className={customClass}
                        style={{
                            display: "inline-block",
                            padding: "0.2em 0.5em",
                            borderRadius: "8px",
                            backgroundColor: "#2987be",
                            transformOrigin: "center",
                            backfaceVisibility: "hidden",
                        }}
                        initial={{rotateY: 90, opacity: 0}}
                        animate={{rotateY: 0, opacity: 1}}
                        exit={{rotateY: -90, opacity: 0}}
                        transition={{
                            duration: text === "seconds" ? 1 : 0.6,
                            ease: "easeInOut",
                        }}
                    >
                        {formattedTime}
                    </motion.span>
                </AnimatePresence>
            ) : (
                <p className={customClass}>{formattedTime}</p>
            )}
            <h5 className={styles.title}>{text}</h5>
        </div>
    )
}

export default TimerBlockTest;