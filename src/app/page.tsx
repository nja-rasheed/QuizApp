'use client'
import { useState } from "react";

type Question = {
  question: string,
  answers: string[],
  correctAnswer: number
}

const questions: Question[] = [
    {
    question: "What is the capital of India?",
    answers: ["New Delhi", "Mumbai", "Chennai", "Karnataka"],
    correctAnswer: 0,
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: ["Earth", "Venus", "Mars", "Jupiter"],
    correctAnswer: 2,
  },
  {
    question: "Who wrote the play 'Romeo and Juliet'?",
    answers: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Leo Tolstoy"],
    correctAnswer: 1,
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
    correctAnswer: 3,
  },
  {
    question: "How many sides does a hexagon have?",
    answers: ["5", "6", "7", "8"],
    correctAnswer: 1,
  }, 
]

export default function Home() {
  const [correct, setCorrect] = useState<boolean>(false);
  const [disabled, setDisabled] = useState<boolean>(false);
  const [wrong, setWrong] = useState<boolean>(false);
  const [clicked, setClicked] = useState<boolean>(false);
  const [finished, setFinished] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [id,setId] = useState(0);

  function checkAnswer(ques_index: number, ans_index: number) {
    setDisabled(true);
    setClicked(true);
    if(ans_index === questions[ques_index].correctAnswer) {
      let newScore = score + 1;
      setScore(newScore);
      console.log("You got the answer correct!");
      setCorrect(true);
      return
    }
    else{
      console.log("You choosed the wrong answer!");
      setCorrect(false);
      setWrong(true);
      return
    }
  }

  function getButtonColor(ans_index:number) {
    if (correct && ans_index === questions[id].correctAnswer) return "bg-green-600 hover:bg-green-800";
    if (wrong && ans_index === questions[id].correctAnswer) return "bg-green-600 hover:bg-green-800";
    if (wrong && ans_index !== questions[id].correctAnswer) return "bg-red-600 hover:bg-red-800";
    return "bg-gray-600 hover:bg-gray-800";
  }

  function goNext() {
    let newId = id+1;
    if(id >= questions.length - 1) {
      console.log("Finished");
      setFinished(true);
    }
    else{
      setId(newId); 
      setCorrect(false); 
      setWrong(false); 
      setDisabled(false); 
      setClicked(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen bg-blue-500 justify-center items-center">
      <h1 className="text-black uppercase">Quiz Taker</h1>

      {finished ? 
        (<div>
          <h2>You scored {score}/{questions.length}</h2>
          <button onClick={() => location.reload()} className="bg-gray-600 hover:bg-gray-800 rounded-lg p-4 my-4">Play Again</button>
        </div>
        )
        :
        <div>
          <span>Score: {score}/5</span>
          {
              <div className="flex flex-col">
                <span className="text-center">{questions[id].question}</span>
                {clicked ? (correct && wrong === false? <span className="text-center">You picked the Correct Answer!</span> : <span className="text-center">You picked a wrong answer!</span>) : <span className="text-center">Pick an Answer</span>}
                {questions[id].answers.map((answer, ans_index) => (
                  <button
                    key={ans_index}
                    disabled={disabled}
                    className={`${getButtonColor(ans_index)} rounded-lg p-4 m-2 disabled:opacity-50 disabled:cursor-not-allowed`}
                    onClick={() => checkAnswer(id, ans_index)}
                  >
                    {ans_index + 1}: {answer}
                  </button>
                ))}

                <button onClick={() => {goNext()}} className="bg-pink-300 rounded-lg w-20 ml-50">Next</button>
              </div>
          }
        </div>
    }
    </div>
  )
}