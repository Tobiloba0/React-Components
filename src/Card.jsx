import profilePic from './assets/mySemicolonImage.jpeg';

function Card(){
    return(
        <div className = "card">
            <img className = "card-image"src= {profilePic} alt="this is an image" />
            <h2 className = "card-title"> Tobiloba Code</h2>
            <p className = "card-text">I am a student and I play the keyboard</p>
        </div>
    );

}

export default Card;