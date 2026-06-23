import { useState } from 'react'
import './App.css'

function App() {

  const [count, setCount] = useState(0);
  const [showAnswer, isFlipped] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [answerResult, setAnswerResult] = useState('');
  //true -> card flipped (answer side). false -> showing question

  const flashcards = [
    {
      question: "What symbol is used for single-line comments in JS?",
      answer: "//"
    }, 
    {
      question: "What keyword declares a variable that cannot be changed?",
      answer: "const"
    },
    {
      question: "What value is returned by a function that has no return statement?",
      answer: "undefined"
    },
    {
      question: "What array method removes the last element?",
      answer: "pop"
    },
    {
      question: "What operator checks if two values are not strictly equal?",
      answer: "!=="
    },
    {
      question: "What builtin object handles mathematical operations?",
      answer: "Math"
    },
    {
      question: "What method converts a string to all lowercase letters?",
      answer: ".toLowerCase()"
    },
    {
      question: "What function updates a state variable named count?",
      answer: "setCount"
    },
    {
      question: "What does the virtual DOM do?",
      answer: "It keeps a lightweight copy of the UI in memory."
    },
    {
      question: "Are props in React mutable or immutable?",
      answer: "immutable"
    }
  ];

  function toggleCards() {
    isFlipped(prevBool => !prevBool)
  };

  function handleNext() {
    if (count === flashcards.length-1) {
      return
    }

    setCount(prevCount => prevCount + 1)
    isFlipped(false)
    setAnswerResult('')
  };

  function handlePrev() {
    if (count <= 0) {
      return
    }

    setCount(prevCount => prevCount - 1)
    isFlipped(prevBool => false)
    setAnswerResult('')
  }

  function checkAnswer() {
    const answer = flashcards[count].answer.toLowerCase();
    const userGuessed = userInput.toLowerCase();

    if (userGuessed === answer) {
      setAnswerResult('correct')
    } else {
      setAnswerResult('wrong')
      isFlipped(true)
    }

  }

  return (
    <>
      <div className='flashcards-game row-style'>

        <div className='top-content'>
        <h1>The ultimate React flashcards quiz!</h1>
        <p>Number of cards: {flashcards.length}</p>
        </div>

        <div className={`flashcards row-style ${showAnswer ? 'answer-side' : 'question-side'} ${answerResult}`} onClick={toggleCards}>
          <p>
            {showAnswer ? flashcards[count].answer : flashcards[count].question}
          </p>
        </div>

        <div className='user-answer'>

          <label 
          type="text"
          className={`row-style ${answerResult}`}
          >
            Guess answer here:
            <input 
            type="text" 
            placeholder='Enter here' 
            id="userAnswer"
            value={userInput}
            onChange = {(e) => setUserInput(e.target.value)}
            />
            <button className='button' onClick={checkAnswer}>Submit</button>

          </label>
          
        </div>

        <div className='button-section row-style'>
          <button 
            className='button' 
            onClick={handlePrev} 
            disabled={count === 0}
          >
            Prev
          </button>
          
          <button 
            className='button' 
            onClick={handleNext} 
            disabled={count === flashcards.length - 1}
          >
            Next
          </button>
        </div>

      </div>

    </>
  )
}
export default App
