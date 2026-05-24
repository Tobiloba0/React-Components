import React, {useState} from 'react';

function MyComponent(){

    const [name, setName] = useState("Guest");
    const [quantity, setQuantity] = useState("");
    const [comment, setComment] = useState("");
    const [payment, setPayment] = useState("");
    const [pickUp, setPickUp] = useState("Delivery");


    const handleNameChange = (event)=> {
        setName(event.target.value);
    }

    const handleQuantityChange = (event)=>{
        setQuantity(event.target.value);
    }
    
    const handleCommentChange = (event)=>{
        setComment(event.target.value);
    }

    const handlePaymentChage = (event)=>{
        setPayment(event.target.value);
    }

    const handlePickUP =(event)=>{
        setPickUp(event.target.value);
    }

    return(
        <div>
            <p>Name: {name}</p>
            <input value={name} onChange={handleNameChange} />
            <br /> <br />

            <input value={quantity} onChange={handleQuantityChange} type = "number"/>
            <p>Quantity: {quantity} </p>

            <textarea value={comment} onChange={handleCommentChange} placeholder='Enter your comment here'></textarea>
            <p>Comment: {comment} </p>

            <select value={payment} onChange={handlePaymentChage}>
                <option value="">Select an option</option>
                <option value="MasterCard">MasterCard</option>
                <option value="VisaCard">VisaCard</option>
            </select>
            <p>Payment: {payment}</p>

            <label>
                <input type="radio" value = "Pick Up" checked={pickUp === "Pick Up"}
                onChange={handlePickUP}/>
                Pick Up
                <br />
            </label>

            <label>
                <input type="radio" value = "Delivery" checked ={pickUp === "Delivery"}
                onChange={handlePickUP}/>
                Delivery
            </label>
            <p>Shipping: {pickUp}</p>
            
            
        </div>
    );

}
export default MyComponent