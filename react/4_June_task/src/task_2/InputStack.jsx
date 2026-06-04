import { useState } from "react";

function InputStack() {
    const [ lastString, setLastString ] = useState("Enter a Word");
    const [ inputValue, setInputValue ] = useState("");

    const [mainStack, setMainStack] = useState([]);
    const [redoStack, setRedoStack] = useState([]);

    const handelSubmit = (e) => {
        e.preventDefault();
        if (!inputValue) return;
        
        setMainStack([...mainStack, inputValue]);
        setRedoStack([]);

        setLastString(inputValue);
        setInputValue("");
    }

    const handelUndo = () => {
        if (mainStack.length === 0) return;
        
        setRedoStack([...redoStack, mainStack[mainStack.length - 1]]);
        const newMainStack = mainStack.slice(0, mainStack.length - 1);
        setMainStack(newMainStack);

        setLastString(newMainStack.length > 0 ? newMainStack[newMainStack.length - 1] : "Enter a Word");
    }

    const handelRedo = () => {
        if (redoStack.length === 0) return;
        
        const nextItem = redoStack[redoStack.length - 1];
        setMainStack([...mainStack, nextItem]);
        setRedoStack(redoStack.slice(0, redoStack.length - 1));

        setLastString(nextItem);
    }

    return(
        <>
            <form onSubmit={handelSubmit} style={{ display: "inline" }}>
                <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
                <button type="submit">Submit</button>
            </form>
        
            <h1>{lastString}</h1>
            <button onClick={handelUndo} disabled={mainStack.length === 0}> UNDO </button>
            <button onClick={handelRedo} disabled={redoStack.length === 0}> REDO </button>
        </>
    )

}

export default InputStack;