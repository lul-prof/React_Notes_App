import { useState } from "react";
import "./App.css";
import Header from "./components/header.jsx";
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