import React,{useEffect, useState} from 'react'
import styled from 'styled-components'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { adminLogin } from '../redux/actions/adminAction'


import {useAlert} from 'react-alert'
import axios from 'axios'

const Container = styled.div`min-height:100vh;width:100%;box-sizing:border-box;padding:24px;display:flex;align-items:center;justify-content:center;background:radial-gradient(900px 500px at 15% 10%,rgba(56,189,248,.35),transparent 60%),radial-gradient(800px 500px at 90% 90%,rgba(168,85,247,.28),transparent 60%),linear-gradient(135deg,#020617,#0f172a 45%,#1e3a8a);`

const Wrapper = styled.div`width:min(1040px,100%);display:grid;grid-template-columns:1.1fr .9fr;gap:0;background:rgba(15,23,42,.66);backdrop-filter:blur(20px);border:1px solid rgba(148,163,184,.25);border-radius:28px;box-shadow:0 30px 80px rgba(0,0,0,.5);overflow:hidden;color:#e2e8f0;@media(max-width:760px){grid-template-columns:1fr}`
const Left = styled.div`display:flex;flex-direction:column;justify-content:center;gap:14px;padding:48px;background:linear-gradient(160deg,rgba(37,99,235,.35),rgba(6,182,212,.12));@media(max-width:760px){padding:28px 24px 8px;text-align:center}`

const Logo = styled.h3`font-size:clamp(38px,6vw,60px);font-weight:900;letter-spacing:-.03em;margin:0;background:linear-gradient(90deg,#fff,#7dd3fc,#c4b5fd);-webkit-background-clip:text;background-clip:text;color:transparent;`

const Desc = styled.span`font-size:clamp(16px,2.4vw,22px);line-height:1.5;color:#cbd5e1;`

const Right = styled.div`display:flex;flex-direction:column;justify-content:center;padding:36px;@media(max-width:760px){padding:20px 24px 28px}`

const LoginBox = styled.form`display:flex;flex-direction:column;gap:16px;padding:8px;`
const LoginInput = styled.input`height:54px;box-sizing:border-box;width:100%;border-radius:14px;border:1px solid rgba(148,163,184,.35);background:rgba(2,6,23,.55);color:#f8fafc;font-size:16px;padding:0 18px;outline:none;transition:.2s;&::placeholder{color:#94a3b8}&:focus{border-color:#38bdf8;box-shadow:0 0 0 4px rgba(56,189,248,.18)}`

const LoginButton = styled.button`height:54px;border-radius:14px;border:none;background:linear-gradient(90deg,#2563eb,#06b6d4);color:#fff;font-size:17px;font-weight:800;cursor:pointer;box-shadow:0 12px 30px rgba(37,99,235,.4);transition:.2s;&:hover{transform:translateY(-1px);filter:brightness(1.1)}`




const AdminLogin = () => {
    const dispatch = useDispatch();
    const store = useSelector((state) => state)
    const alert = useAlert();

    const [regNum,setRegNum] = useState("");
    const [password,setPassword] = useState("");
    const [, setErrors] = useState({})
    const [, setIsLoading] = useState(false)
   

    const navigate = useNavigate();

    useEffect(() => {
        if(store.admin.isAuthenticated)
        {
            navigate('/admin')
            alert.success("Admin Login Successful");
        }
    },[alert, navigate, store.admin.isAuthenticated])

    useEffect(() => {
        if(store.error)
        {
            setErrors(store.error)
        }
    },[store.error])

    const [demoMsg,setDemoMsg] = useState('')
    const demoLogin = async () => { setDemoMsg('Connecting to demo account...'); try{ const {data}=await axios.post('/api/admin/demo'); dispatch(adminLogin({registrationNumber:data.admin,password:data.password})); }catch(e){ setDemoMsg('Demo login failed: '+(e.response?.data?.message||e.message||'backend unreachable')); } }
    const loginHandler = (e) => {
        e.preventDefault();
        setIsLoading(true);
        dispatch(adminLogin({registrationNumber:regNum,password}))
    }

    useEffect(() => {
        if(store.error || store.admin.isAuthenticated){
            setIsLoading(false)
        }
        else{
            setIsLoading(true)
        }

    },[store.error,store.admin.isAuthenticated]) 

  return (
    <Container>
        <Wrapper>
            <Left>
                <Logo>Smart ERP</Logo>
                <Desc>Admin Login</Desc>
            </Left>
            <Right>
               
                       <LoginBox>
                           <LoginInput placeholder="Admin GR Number" type="text" onChange={(e) => setRegNum(e.target.value)} required/>
                           <LoginInput placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} required/>
                           <LoginButton type="submit" onClick={loginHandler}>
                               Log In
                           </LoginButton>
                       </LoginBox>
                   
                
            <p style={{textAlign:"center"}}><button type="button" onClick={demoLogin} style={{background:"transparent",border:"1px solid #38bdf8",color:"#7dd3fc",borderRadius:999,padding:"10px 18px",fontWeight:800,cursor:"pointer"}}>Demo Admin Login</button>{demoMsg&&<span style={{display:"block",marginTop:10,color:"#fda4af",fontSize:14}}>{demoMsg}</span>}</p><p style={{textAlign:"center"}}><a href="/register" style={{color:"#7dd3fc",fontWeight:700}}>New here? Register</a></p></Right>
        </Wrapper>
    </Container>
  )
}

export default AdminLogin
