import { useState } from 'react'
import './App.css'
import Accordian from "./Components/Accordian.jsx"
import ContentTabs from './Components/ContentTabs.jsx'
const tabs=[
  {id:"overview",label:"Overview",content:"This is the overview content."},
  {id:"features",label:"Features",content:"This is the features content."},
  {id:"pricing",label:"Pricing",content:"This is the pricing content."}
]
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
      <ContentTabs items={tabs}/>
    </>
  )
}

export default App
