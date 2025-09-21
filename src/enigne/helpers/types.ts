import type {Ref} from "react";
import type { DecisionData } from 'flip-toolkit/lib/types';

export type TypeSmile = {
    id: string,
    count: number,
    smile: string
}
export type TypeSmilesState = {
    smiles: TypeSmile[],
    winner: TypeSmile | null
}
export type TypeButtonProps = {
    text: string,
    type?: 'button' | 'submit' | 'reset',
    cssClass?: string,
    baseClass?: string,
    onClick?: () => void,
}
export type TypeButtonSmile = {
    smile: TypeSmile,
    onClick?: () => void,
}
export type TypeTime = {
    hours: number,
    minutes: number,
    seconds: number
}
export type TypeTimeState = {
    time: TypeTime
}
export type TypeTimeBlock = {
    text: string,
    time: number,
    cssClass?: string
}

export type TypeTimer = {
    hours: number,
    minutes: number,
    seconds: number,
    milliseconds: number
}

export type TypeTimerState = {
    time: TypeTimer,
    timerResults: TypeTimer[],
    timerStatus: boolean
}

export type TimerBlockTestProps = {
    text: string,
    time: number,
    cssClass?: string,
    animated? : boolean
}

export type TypeTodo = {
    id: string;
    text: string;
    completed: boolean;
}

export type TypeTodoState = {
    todos: TypeTodo[],
    editingTodo: TypeTodo | null,
    error: { error: string } | null
}

export type TypeFormProps =  {
    inputRef: Ref<HTMLInputElement | null>
}

export type TypeStatistics = {
    todos: TypeTodo[]
}

export type TypeTodoItemProps =  {
    todo: TypeTodo;
}

export type DecisionDataWithAppear = DecisionData & {
    isAppearing?: boolean;
};

export type Project = {
    title: string;
    description: string;
    technologies: string;
    icon: string;
};
