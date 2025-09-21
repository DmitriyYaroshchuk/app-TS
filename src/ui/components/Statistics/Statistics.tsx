import type {JSX} from "react";
import type {TypeStatistics} from "../../../enigne/helpers/types.ts";
import styles from './statistics.module.scss';

function Statistics(props: TypeStatistics) : JSX.Element {
    const { todos } = props;
    return (
        <div className={styles.statistics}>
            <span className="statistics__text">Всего задач / выполнено / не выполнено:</span>
            <span className="statistics__overall">{ todos.length ? todos.length : 0 }</span>
            <span className="statistics__completed">{ todos.filter(todo => todo.completed).length }</span>
            <span className="statistics__notCompleted">{ todos.filter(todo => !todo.completed).length }</span>
        </div>
    )
}
export default Statistics;