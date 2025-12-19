'use client'

import { useState } from "react"
import { bookings } from "./utilities";

const today = new Date();

export default function Home() {


  const [shouldValidate, setShouldValidate] = useState(false as boolean);
  const [email, setEmail] = useState('' as string);
  const [peopleCount, setPeopleCount] = useState(0 as number);
  const [date, setDate] = useState('' as string);
  const [note, setNote] = useState('' as string);

  const [username, setUsername] = useState('' as string);
  const [password, setPassword] = useState('' as string);

  const handleInput = (type: string) => (event: any) => {

    try {
      const { value } = event.target;

      switch (type) {
        case "email": setEmail(value);break;
        case "date": setDate(value);break;
        case "peopleCount": setPeopleCount(value);break;
        case "notes":setNote(value);break;
        case "username":setUsername(value);break;
        case "password":setPassword(value); break;
      }
    } catch (error) {
      console.error(error)
    }
    
  }

  const triggerValidation = () => {
    setShouldValidate(true)
  }

  const addBookings = () => {
    // check overlap;
    for (const booking of bookings) {
      const { date } = booking;
    }
  } 

  const validateUser = () => {

    if (username !== "123" && password !== "123") return;
    addBookings();
    setShouldValidate(false) // after succeed validation
  }

  return (
    <div>

      <input placeholder="email" type="email" onChange={handleInput("email")} value={email}></input>
      <input type="datetime-local" onChange={handleInput("date")} value={date}></input>
      <input placeholder="number of people" type="number" onChange={handleInput("peopleCount")} value={peopleCount}></input>
      <input placeholder="optional notes" type="text" onChange={handleInput("notes")} value={note}></input>
      <button onClick={triggerValidation}>Submit</button>

      {shouldValidate ? <div className="validation">
        <input placeholder="username" onChange={handleInput("username")} value={username}></input>
        <input placeholder="password" type="password" onChange={handleInput("password")} value={password}></input>
        <button onClick={validateUser}>Validate</button>
      </div> : null }
      
    </div>  
  );
}
