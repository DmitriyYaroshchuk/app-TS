import {nanoid} from "nanoid";
import type {TypeSmile} from "./types.ts";


const defaultSmiles : TypeSmile[] = [
    { id: nanoid(), count: 0, smile: '👿' },
    { id: nanoid(), count: 0, smile: '👀' },
    { id: nanoid(), count: 0, smile: '👣' },
    { id: nanoid(), count: 0, smile: '🎩' },
    { id: nanoid(), count: 0, smile: '😜' },
];

export default defaultSmiles;