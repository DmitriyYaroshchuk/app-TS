import type {JSX} from "react";
import Header from "./Header/Header.tsx";
import {Outlet} from "react-router";
import Footer from "./Footer/Footer.tsx";
import Wrapper from "../containers/Wrapper/Wrapper.tsx";
import Container from "../containers/Container/Container.tsx";

function Layout(): JSX.Element {
    return (
        <Wrapper>
            <Header/>
            <Container>
                <Outlet/>
            </Container>
            <Footer/>
        </Wrapper>
    )
}

export default Layout;