import React,{ useState } from "react";

function Counter(){
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };

    const decrement = () => {
        setCount(count - 1);
    };

    const resetCount = () => {
        setCount(0);
    };
    
    return(
        <>
            <h2 className="h2">{count}</h2>
            <button className="inc-btn" onClick={increment}> + </button>
            <button className="reset-btn" onClick={resetCount}> Reset </button>
            <button className="dec-btn" onClick={decrement}> - </button>
        </>
    );
}

export default Counter