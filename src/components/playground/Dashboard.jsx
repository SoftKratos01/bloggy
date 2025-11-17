
import { useState } from "react";

const Dashboard = ()=> {


    // const appMode = 'lightmode';
    const [appMode, setAppMode] = useState('lightmode')
    //do consitional rendering using if else statement

    function lightmodeToggle(){
        setAppMode('lightmode')
    }

    function darkmodeToggle(){
        setAppMode('darkmode')
    }

    if(appMode == 'lightmode'){
        return (
          <div className="row bg-light py-5">
            <div className="col">
              <h1>Dashboard</h1>
              <button className="btn btn-outline-dark" onClick={darkmodeToggle}>
                Dark Mode
              </button>
            </div>
          </div>
        );
    }else{
        return (
          <div className="row bg-dark py-5">
            <div className="col">
              <h1>Dashboard</h1>
              <button
                className="btn btn-outline-light"
                onClick={lightmodeToggle}
              >
                Dark Mode
              </button>
            </div>
          </div>
        );
 }
}

export default Dashboard