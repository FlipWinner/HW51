import './App.css'
import './components/Slot/Slot.css'
import {useState} from "react";
import {Slot} from "./components/Slot/Slot.tsx";

const App = () => {
    const [numbers, setNumbers] = useState<number[]>([5, 11, 16, 23, 32]);

    const getNumbers = () => {
        const newNumbers: number[] = [];
        for (let i = 0; i < 5; i++) {
            newNumbers.push(Math.floor(Math.random() * (36 - 5 + 1)) + 5);
            console.log(newNumbers[i]);
        }
        newNumbers.sort((a, b) => a - b);
        setNumbers(newNumbers);
    };

    return (
        <>
            <div className="container">
                    <button className="button" onClick={getNumbers}>New numbers</button>
                <div className="card">
                    {numbers.map((number, i) => (<Slot key={i} number={number} />))}
                </div>
            </div>
        </>
    );
};

export default App
