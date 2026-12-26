import { useState } from 'react'
import './App.css'
import Accordian from "./Components/Accordian.jsx"
const questions=[
  {
    id: 1,
    question: "What is React?",
    answer: "React is a JavaScript library for building user interfaces."
  },
  {
    id: 2,
    question: "What is JSX?",
    answer: "JSX is a syntax extension for JavaScript that looks similar to XML or HTML."
  },
  {
    id: 3,
    question: "What is a component in React?",
    answer: "A component is a reusable piece of code that returns React elements."
  }
]
function App() {

  return (
    <>
      <Accordian items={questions}/>
    </>
  )
}

export default App
