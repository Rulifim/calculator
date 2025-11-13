import { useState } from "react";
import { Numbers } from "./Numbers";
import React from "react";
import "../calculator.css";
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];
function result() {
    return(()=>{var res = 0; operator == "+" ? res = (parseInt(value2)+parseInt(value1)):
                    res = (parseInt(value1)-parseInt(value2))})
}
function Calculator() {
    const [value1, setValue1] = useState("");
    const [value2, setValue2] = useState("");
    const [result, setResult] = useState("");
    const [operator, setOperator] = useState("");
    const [display, setDisplay] = useState("")
        return (
        <div className="wrapper">
            <div className="display">{display}</div>
            <div className="buttons">
                <div className="numbers">
                    <button onClick={()=>{setOperator("");
                 setValue1("");
                 setDisplay("");
                   setValue2("");
                   setResult("")}}id="grey_button" className="button">AC</button>
                    <button id="grey_button" className="button">+/-</button>
                    <button id="grey_button" className="button">%</button>
                    {numbers.map((number, index) => (
                <Numbers key={index}
                operator={operator}
                 number={number}
                 value1={value1}
                  setValue1={setValue1}
                   setValue2={setValue2}
                   value2={value2}
                   display={display}
                   setDisplay={setDisplay}/>
            ))}
                    <button className="button">,</button>
                </div>
                <div className="operators">
                    <button id="operator" className="button">/</button>
                    <button id="operator" className="button">*</button>
                    <button onClick={() => {setDisplay(display+"+");
                                    console.log("val1",value1);
                                    console.log("val2",value2);
                                    setValue1((parseInt(value1)+parseInt(value2)));
                                        setValue2("");
                                        setOperator("+");
                                    }} id="operator" className="button">+</button>
                    <button onClick={() => {setDisplay(display+"-");
                                    setValue1((parseInt(value1)-parseInt(value2)));
                                        setValue2("");
                                        setOperator("-");
                                    }} id="operator" className="button">-</button>
                    <button onClick={()=>{var res = 0; operator == "+" ? res = (Number(value2)+Number(value1)):
                    res = (Number(value1)-Number(value2));setResult(res);
                        setDisplay(res);
                        setValue1(res);
                        setOperator(""); 
                        setValue2("")}} id="operator" className="button">=</button>
                </div>
            </div>
        </div>
    )
}
export default Calculator;