import Calculator from "./calculator";
import '../calculator.css';
export const Numbers = ({
    number,
    operator,
    setValue1,
    value1,
    setValue2,
    value2,
    display,
    setDisplay
}) => {
    return (
        <button
            type="button"
            className="button"
            onClick={() => {
                if (operator) {
                    setValue2(`${value2}${number}`);
                    setDisplay(display + number)
                } else {
                    setValue1(`${value1}${number}`);
                    setDisplay(display + number)
                }
            }}
        >
            {number}
        </button>
    );
};