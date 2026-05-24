
function Button(){
    let count = 0;

    const handleClick2 = (event)=> {
        console.log(event.target.textContent = "OUCH") ;
       
    }

    return (<button onClick={(event) =>handleClick2(event)}>Click Me </button>); 
     
}

export default Button