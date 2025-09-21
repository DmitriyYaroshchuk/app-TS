import styles from "../Container/container.module.scss";
import type {JSX, ReactNode} from "react";

type ContainerProps = {
    children: ReactNode
}
function Container({ children } : ContainerProps) : JSX.Element {
    return <div className={styles.container}>{children}</div>
}
export default Container;