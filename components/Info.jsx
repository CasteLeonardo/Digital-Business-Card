export default function Info(){
    return(
        <header>
            
            <div className="info-container">
                <img className="profile-img" src="./images/Me.jpeg"/>
                <h1>Leonardo Castellanos</h1>
                <span>FrontEnd Developer</span>
                <p></p>
                <div className="btn-container">
                    <button className="whiteBtn"><img src='./images/Mail.png'/>Email</button>
                    <button className="blueBtn"><img src='./images/linkedin.png'/>Linkdln</button>
                </div>
            </div>
        </header>
    )
}