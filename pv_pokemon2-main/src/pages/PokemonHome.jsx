import React from "react";
import { NavLink } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import Container from "../components/Container.jsx";
import Descricao from "../components/Descricao.jsx";


export default function App() {
 const navigate = useNavigate();
    return(
        <>
        <div className="home-background">
            <Container />
            <Descricao />
        </div>
        </>
    )
}