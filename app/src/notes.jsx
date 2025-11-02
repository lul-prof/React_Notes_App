import { useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Note from "./components/Note.jsx";

function Notes(){
    return (
        <>
        <Header />
        <Note />

        </>
    );
}

export default Notes;
