import { useState } from 'react';
import NewUser from './NewUser';
function Login() {
    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");

    const handleUserName = (e) => {
        setUserName(e.target.value);
        console.log(e.target.value);
    };
    const handlePassword = (e) => {
        setPassword(e.target.value);
        console.log(e.target.value);
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(username, password);
        return <NewUser/> 
    }

  return (
      <form onSubmit={handleSubmit} >
          <input
              type="name"
              name="username"
              placeholder="Name"
              onChange={(e)=> handleUserName(e) }
          />
          <input
              type="password"
              name="loginPassword"
              placeholder="Password"
              onChange={(e) => handlePassword(e)}
          />
          <input type="submit" value="Submit" />
          <br></br>
          <input type ="button" value="Reset Password" />
          <input type ="button" value ="New User"/>
      </form>
  );
}
/*todo list: 
form validation
button functionality for reset and new user
*/


export default Login;