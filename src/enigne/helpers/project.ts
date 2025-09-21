import type {Project} from "./types.ts";

const projects: Project[] = [
    {
        title: "Emoji Voting App",
        description: "Интерактивное приложение для голосования за смайлы. Пользователи могут выбирать смайлы, отслеживать количество голосов в реальном времени и определять победителя. Все данные сохраняются в localStorage.",
        technologies: "React, TypeScript, Redux Toolkit, Framer Motion, localStorage",
        icon: "😃"
    },
    {
        title: "Countdown Timer App",
        description: "Приложение обратного отсчета до полуночи с отображением часов, минут и секунд. Анимации обеспечивают плавное обновление интерфейса и делают таймер более наглядным.",
        technologies: "React, TypeScript, Redux Toolkit, Framer Motion",
        icon: "⏳"
    },
    {
        title: "Stopwatch Timer App",
        description: "Таймер с точностью до миллисекунд, поддерживающий старт, паузу, остановку, перезапуск и сохранение промежуточных результатов. История времени отображается пользователю.",
        technologies: "React, TypeScript, Redux Toolkit, Framer Motion",
        icon: "⏱️"
    },
    {
        title: "Todo List App",
        description: "Полнофункциональное приложение для управления задачами: создание, редактирование, удаление и отметка выполненных задач. Встроенная статистика и анимации элементов делают работу с приложением удобной.",
        technologies: "React, TypeScript, Redux Toolkit, Axios, Framer Motion",
        icon: "📝"
    },
];
export default projects;