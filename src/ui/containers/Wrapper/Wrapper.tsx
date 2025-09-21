import type {JSX, ReactNode} from "react";
import styles from './wrapper.module.scss';

type WrapperProps = {
    children: ReactNode
}
function Wrapper({children} : WrapperProps) : JSX.Element {
    return <div className={styles.wrapper}>{children}</div>
}
export default Wrapper;