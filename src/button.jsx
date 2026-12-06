import React from "react";
import verifyButton from "./verify.svg";

const errorCodes = {
  'access_denied': 'You have denied the consent to release data to the partner. Please verify again.',
  'invalid_request':'The owner of this application is missing a required parameter or it is malformed',
  'invalid_client': 'The owner of this application is using an incorrect Client ID',
  'invalid_redirect_uri': 'The owner of this application has an incorrect Redirect URI. Please check the values match',
  'unsupported_response_type':'The owner of this application has an unsupported response type. Please check the parameters',
  'invalid_scope': 'The owner of this application has an invalid scope. Please check your policies are enabled and the scope has been updated.'
}

let clientID = 'Insert Client ID here'
let redirectURI = 'Insert Redirect URI here'
let scopes = 'Insert scopes here'
let endpoint = `https://groups.id.me/?client_id=${clientID}&redirect_uri=${redirectURI}&response_type=token&scopes=${scopes}`
// An error redirect looks like #error=access_denied&error_description=...
let error = new URLSearchParams(window.location.hash.slice(1)).get('error')
let displayMessage
let location = error !== null

if(location) {
  displayMessage = (
    <span className= 'errorMessage'>ERROR: {errorCodes[error]}</span>
  )
}

function Button() {
     
  return (
  
    <div className="idmebutton">
      <div className='errorMessage'>
      <p>{location && displayMessage} </p>
      </div>
      <a href={endpoint}>
        <img src={verifyButton} alt="Verify with ID.me" />
      </a>
    
    </div>
  );//return
}//Button


export default Button;
