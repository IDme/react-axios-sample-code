import React, { useState, useEffect } from "react";
import axios from "axios";
import Button from "./button";
import Results from "./results";
import './App.css';

function IDme() {
  const [payload, setPayload] = useState(null);
  // The redirect fragment looks like #access_token=...&token_type=bearer&...
  const token = new URLSearchParams(window.location.hash.slice(1)).get("access_token");
  
  const findAttributeValue = (attr) => {
    return payload ? payload.attributes.find(element => element.handle == attr).value : null
  } 
  
  const fname = findAttributeValue('fname')
  const lname = findAttributeValue('lname')
  console.log(payload)


  useEffect(() => {
    if (token) {
      const tokenEndpoint = `https://api.id.me/api/public/v3/attributes.json?access_token=${token}`;
      
    const asyncFetch = async (endpoint) => {
      try {
        const response = await axios(endpoint);
        const data = await response.data;
        setPayload(data);
      } catch (error) {
        console.log("Error:", error);
      }
    };
    asyncFetch(tokenEndpoint);
  }//if
}, [])//useEffect

  const view = payload ? <Results fname={fname} lname={lname} /> : <Button /> 

  return <div>{view}</div>; //return
} //component

export default IDme;
