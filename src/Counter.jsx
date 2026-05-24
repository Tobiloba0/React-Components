import React, {useState} from 'react';

function Counter(){
    const [count, setCount] = useState(0);

    function increament(){
        setCount(c => c + 1);
        setCount(c => c + 1);
        setCount(c => c + 1);
    }; 
    const handleReset = ()=> setCount(0);
    const handleDecreament = ()=> {
        if (count > 0){
            setCount(count -1);
        }
        
    };

    return(
        <div className= "counter-container">
            <p className='count-display'>{count}</p>
            <button className = "counter-button" onClick={increament}>Increment</button>
            <button className = "counter-button" onClick={handleReset}>Reset</button>
            <button className = "counter-button" onClick={handleDecreament}>Decrement</button>
        </div>
    );

} 

export default Counter;