import type {JSX} from "react";
import {Route, Routes} from "react-router";
import routers from "./enigne/helpers/routers.ts";
import Layout from "./ui/components/Layout.tsx";


function App() : JSX.Element {
    return (
        <>
            <Routes>
                <Route
                    path='/'
                    element={<Layout/>}
                >
                    {
                        routers.map((route) =>
                            <Route
                                key={route.path}
                                path={route.path}
                                element={route.element}
                            />
                        )
                    }
                </Route>
            </Routes>
        </>
    )
}
export default App
