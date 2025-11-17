import React from 'react'
import Header from './components/playground/Header'
import Products from './components/playground/Products'
import Quotes from './components/playground/Quotes'
import Footer from './components/playground/Footer'
import Dashboard from './components/playground/Dashboard'
import Login from './components/playground/Login'

import 'bootstrap/dist/css/bootstrap.min.css'
import { useState } from 'react'
import Swal from "sweetalert2";


const Playground = () => {
    const products = ['samsung tab','10kg of fish','macbook pro','galaxy fold'];
    const posts = [
      {
        id: 1,
        title: "Never Give Up",
        summary:
          "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        poster: " Winston Churchill",
        date: "september 30 1967",
      },
      {
        id: 2,
        title: "Destiny is you",
        summary:
          "The only person you are destined to become is the person you decide to be.",
        poster: " Ralph Waldo Emerson",
        date: "August 30 1998",
      },
      {
        id: 3,
        title: "Hardwork is life",
        summary: "The only place you find success before work is in the dictionary",
        poster: "May V. Smith",
        date: "June 30 2000",
      },
      {
        id: 4,
        title: "Dont Dream it, Work it!",
        summary: "I never dreamed about success. I worked for it",
        poster: "Estée Lauder",
        date: "June 30 2000",
      },
    ];
    const isLoggedIn = true;
    // let bal = 1000;       // because bal is dynamic it should not be kept in a variable instead use state

    // to handle a dynamic bal 
    const [bal, setBal] = useState(0)
    const [amount, setAmount] = useState('');
    function deposit(){
      if (amount < 1 ){
        Swal.fire({
          title: "Invalid!",
          text: "Please eneter a valid amount to deposi",
          icon: "error",
          confirmButtonText: "Ok",
        });
      }else{
        setBal(Number(bal) + Number(amount));
      }
      
    }

  return (
    <div className='container py-5'>
      <Header balance={bal} />
      <Products products={products} />
      <Quotes qs={posts} />

      <button className='btn btn-danger' onClick={()=>{
       if (amount > bal){
        Swal.fire({
          title: "Go Hustle!",
          text: "Insufficicnt Funds",
          icon: "error",
          confirmButtonText: "okay",
        });
       }else{
        setBal(bal - amount)
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "withdrawal Successsfu;l",
          showConfirmButton: false,
          timer: 1500,
        });

       }
      }}>withdraw</button>

      <input type='number' onChange={(e)=>{setAmount(e.target.value)}} value={amount} />

      <button className='btn btn-primary' onClick={deposit}>Deposit</button>
      {/* if a user is logged in render dashboard componenet else render login compenent  */}

      {isLoggedIn ? <Dashboard /> : <Login />}
      <Footer balance={bal} />
    </div>
  );
}

export default Playground