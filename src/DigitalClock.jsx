import { useState, useEffect } from 'react';




function DigitalClock(){

    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, [])

    function formatTime(){
        let hours = time.getHours();
        const minutes =time.getMinutes();
        const seconds = time.getSeconds();
        const meridian = hours > 11 ? "PM" : "AM";

        hours = hours % 12 || 12;


        return `${addingZero(hours)}:${addingZero(minutes)}:${addingZero(seconds)} ${meridian}`;

    }
    

     
    function addingZero(time){
        time = time < 10 ? "0" + time : time;
        return time;
    }


    return (
        <div className='clock-container'>
            <div className='clock'>
                <span>{formatTime()}</span>
            </div>

        </div>
    );

}
export default DigitalClock;