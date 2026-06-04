import { useState } from "react";

function Multiplicative (){
    const [x, setX] = useState(1);
    const [count, setCount] = useState(0);

    const handelClick = () => {
        setCount(count + 1);
        console.log(count);
        if((count + 1) % 3 == 0){
            setX(x * 2);
        }
    }

    return (
        <>
            <h1>Current value : {x}</h1>
            <button onClick={handelClick}> Button clicks : {count}</button>
        </>
    )
}

export default Multiplicative;