import { useState } from 'react';
import { createClient } from "@supabase/supabase-js"
const supabase = createClient("https://ctcuodecagrkcktwbsza.supabase.co","sb_publishable_KpW9kpT1RFkqKWj-oORG2A_5rnFNVKP");


function Login() {
    
 const[email, em] = useState("");
 const[password, setpassword] = useState("")
 async function signup(){
    console.log(email,password)
    const {data,error} = await supabase.auth.signUp({email, password})
    if(error)console.log(error.message)
    if(data)console.log(data)
 }
 
 
 
 
 return(
    <div className=''>
        <input type="text"id='email'placeholder='enter your email'onChange={(e)=>em(e.target.value)} />
        <input type="text"id='password'placeholder='enter your password'onChange={(e)=>setpassword(e.target.value)} />
        <button onClick={signup}>submit</button>
    </div>
 )
}

export default Login;
