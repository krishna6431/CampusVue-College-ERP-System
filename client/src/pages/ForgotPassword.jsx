import React, { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate,useParams } from 'react-router-dom'
import {useAlert} from 'react-alert'

import { getOTPStudent, submitOTPStudent } from '../redux/actions/studentAction'
import { getOTPFaculty, submitOTPFaculty } from '../redux/actions/facultyAction'

import styled from 'styled-components'

import {MailOutline,Phone,SupervisorAccount,} from '@material-ui/icons'

const Container = styled.div`min-height:100vh;width:100%;box-sizing:border-box;padding:24px;display:flex;justify-content:center;align-items:center;background:radial-gradient(800px 500px at 20% 10%,rgba(56,189,248,.3),transparent 60%),linear-gradient(135deg,#020617,#1e3a8a);`

const ProfileBox = styled.div`background:rgba(15,23,42,.72);backdrop-filter:blur(20px);border:1px solid rgba(148,163,184,.25);border-radius:24px;box-shadow:0 30px 80px rgba(0,0,0,.5);width:min(460px,100%);box-sizing:border-box;padding:12px 8px;color:#e2e8f0;`

const ProfileHeader = styled.h1`text-align:center;color:#f8fafc;font-size:26px;font-weight:900;padding:20px;border-bottom:1px solid rgba(148,163,184,.2);margin:0;`

const ProfileForm = styled.form` 
display:flex;
flex-direction: column;
align-items:center;
justify-content:space-evenly;
margin: auto;
padding: 2vmax;
height: 70%;
>div{
    display:flex;
    align-items:center;
    width:100%;
}
`
const ProfileName = styled.div` 
>select{
    padding:1vmax 4vmax;
    padding-right:1vmax;
    width:100%;
    box-sizing:border-box;
    border:1px solid rgba(0,0,0,0.267);
    border-radius:4px;
    font:300 0.9vmax;
    outline:none;
};
>svg{
    position:absolute;
    transform:translateX(1vmax);
    font-size:1.6vmax;
}
`
const ProfileEmail = styled.div` 
>svg{
    position:absolute;
    transform:translateX(1vmax);
    font-size:1.6vmax;
}
`
const ProfilePhone = styled.div` 
>svg{
    position:absolute;
    transform:translateX(1vmax);
    font-size:1.6vmax;
}
`

const ProfileInput = styled.input` 
padding:1vmax 4vmax;
padding-right:1vmax;
width:100%;
box-sizing:border-box;
border:1px solid #38bdf8;
border-radius:4px;
font:300 0.9vmax;
outline:none;
`
const ProfileButton = styled.button` 
border:none;
background:linear-gradient(90deg,#2563eb,#06b6d4);
color:white;
font:300 0.9vmax;
width: 100%;
  padding: 0.8vmax;
  cursor: pointer;
  border-radius: 4px;
  outline: none;
  box-shadow:0 2px 5px rgba(0,0,0,0.219);
`

const ForgotPassword = () => {
    const store = useSelector((store) => store)
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const params = useParams();
    const alert = useAlert();

    const [user,setUser] = useState("");
    const [email,setEmail] = useState("");
    const [otp, setOtp] = useState('')
    const [newPassword, setNewPassword] = useState('')
    const [confirmNewPassword, setConfirmNewPassword] = useState("")
    
   
    const [helper,setHelper] = useState(false);

    useEffect(() => {
      setUser(params.user);
    },[params.user])


    useEffect(() => {
        if (store.student.flag) {
            setHelper(true)
        }
    },[store.student.flag])

    const sendOtpHandler = (e) => {
        e.preventDefault();
        if(user === "student")
        {
            dispatch(getOTPStudent({email}))
        }

        else if (user === "faculty") {
            dispatch(getOTPFaculty({email}))
         }
    }
    
    const submitOtpHandler = (e) => {
        e.preventDefault();  
        if (user === "student") {
            dispatch(submitOTPStudent({ email, otp, newPassword, confirmNewPassword }));
            alert.success("Please login with New Password");
            navigate('/');
        }
        else if (user === "faculty")
        {
            dispatch(submitOTPFaculty({ email, otp, newPassword, confirmNewPassword }));
            alert.success("Please login with New Password");
            navigate('/')
        }

    }

    return(
           <>
           {
               !helper?(
      <Container>
            <ProfileBox>
                <ProfileHeader>
                     Forgot Password
                </ProfileHeader>
                <ProfileForm encType='multiform/form-data' onSubmit={sendOtpHandler}>
                    <ProfileEmail>
                    <MailOutline/>
                        <ProfileInput type="text" placeholder="Email"  onChange = {(e) => setEmail(e.target.value)} required name="email" value={email}/>
                    </ProfileEmail>
                    <ProfileButton type="submit">
                        Submit
                    </ProfileButton>
                </ProfileForm>
            </ProfileBox>
        </Container>
               ):(
        <Container>
            <ProfileBox>
                <ProfileHeader>
                     Forgot Password
                </ProfileHeader>
                <ProfileForm encType='multiform/form-data' onSubmit={submitOtpHandler}>
                    <ProfilePhone>
                        <Phone/>
                        <ProfileInput type="text" placeholder="OTP" required  value={otp} onChange={(e) => setOtp(e.target.value)}/>
                    </ProfilePhone>
                    <ProfileName>
                        <SupervisorAccount/>
                        <ProfileInput type="password" placeholder="New Password" required  value={newPassword} onChange={(e) => setNewPassword(e.target.value)}/>
                    </ProfileName>
                    <ProfileName>
                        <SupervisorAccount/>
                        <ProfileInput type="password" placeholder="Confirm New Password" required  value={confirmNewPassword} onChange={(e) => setConfirmNewPassword(e.target.value)} />
                    </ProfileName>
                    <ProfileButton type="submit">
                        Submit
                    </ProfileButton>
                </ProfileForm>
            </ProfileBox>
        </Container>
               )
           }
           
           </>
    )
}

export default ForgotPassword;