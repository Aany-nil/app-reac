import React, { useState } from 'react'

const App = () => {
  const [fullName, setFullName] = useState("");
  const [nameErr, setNameErr] = useState("");
  const [email, setEmail] = useState("");
  const [emailErr, setEmailErr] = useState("");
  const [address,setAddress] = useState("");
  const [addressErr, setAddressErr] = useState("");
  const [password, setPassWord] = useState("");
  const [passwordErr, setPassWordErr] = useState("");


  const handelFullName = (e) => {
   setFullName(e.target.value);
   setNameErr("");
  }
  const handelPassWord = (e) => {
   setPassWord(e.target.value);
   setPassWordErr("");
  }
   const handelEmail = (e) => {
   setEmail(e.target.value);
   setEmailErr("");
  }
  const handelAddress = (e) => {
   setAddress(e.target.value);
   setAddressErr("");
  }
const passCheck =
 /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  const handelSignUp = () => {
    if(!fullName) {

    setNameErr("Full name is required");  
}
if(!email){
  setEmailErr("Email is required")
}
if(!address){
  setAddressErr("Address is required")
}
if(!password){
  setPassWordErr("Password is required");
}
if(!passCheck.test(password)){
  setPassWordErr("Password is week");
}
  }
  return (

    <div className="flex flex-col m-auto w-2xl border-2 border-brown-700 p-10 rounded-2xl">
      <input onChange ={handelFullName} type="text" placeholder="Full Name" />
      {nameErr && <p>{nameErr}</p>}   
      <input onChange ={handelAddress} type="text" placeholder="Address" />
      {addressErr && <p>{addressErr}</p>}
      <input onChange ={handelEmail} type="email" placeholder="Email" />
      {emailErr &&  <p>{emailErr}</p>}
      <input onChange ={handelPassWord} type="password" placeholder="Password" />
       {passwordErr &&  <p>{passwordErr}</p>}
      <button onClick={handelSignUp}>Sign Up</button>
    </div>
  )
}

export default App
