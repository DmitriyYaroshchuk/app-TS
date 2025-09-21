import React, {type ComponentType} from "react";
import Home from "../../ui/pages/Home/Home.tsx";
import Smiles from "../../ui/pages/Smiles/Smiles.tsx";
import Time from "../../ui/pages/Time/Time.tsx";
import Timer from "../../ui/pages/Timer/Timer.tsx";
import Todo from "../../ui/pages/Todo/Todo.tsx";

export const links = {
    'home': '/',
    'smiles': '/smiles',
    'time': '/time',
    'timer': '/timer',
    'todo': '/todo'
}

const components: Record<keyof typeof links, ComponentType> = {
    home: Home,
    smiles: Smiles,
    time: Time,
    timer: Timer,
    todo: Todo
};

export default Object.entries(links).map(([key, path]) => {
    const Component = components[key as keyof typeof links];
    return {
        path,
        element: React.createElement(Component),
    };
});