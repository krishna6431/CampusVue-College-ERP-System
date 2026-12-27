import React,{useEffect, useState} from 'react'
import styled from 'styled-components'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { facultyLogin } from '../redux/actions/facultyAction'
import { studentLogin } from '../redux/actions/studentAction'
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

const LoginInfo = styled.p`font-size:14px;font-weight:600;cursor:pointer;color:#7dd3fc;margin:0;text-align:center;&:hover{color:#fff}>a{text-decoration:none;color:#fda4af}`



const FacultyStudentLogin = () => {
    const dispatch = useDispatch();
    const store = useSelector((state) => state)
    const {isAuthenticated} = useSelector((state) => state.student);
    const {isAuthenticated:facultyAuthenticated} = useSelector((state) => state.faculty)

    
    const [facultyRegNum, setFacultyRegNum] = useState('')
    const [facultyPassword, setFacultyPassword] = useState('')
    const [studentRegNum, setStudentRegNum] = useState('')
    const [studentPassword, setStudentPassword] = useState('')
    const [, setErrors] = useState({})
    const [, setErrorsHelper] = useState({})
    const [, setIsFacultyLoading] = useState(false)
    const [, setIsStudentLoading] = useState(false)
    const [isStudentLogin,setIsStudentLogin] = useState(true);

    const navigate = useNavigate();

    useEffect(() => {
        if(facultyAuthenticated)
        {
            navigate('/faculty')
            
        }
    },[facultyAuthenticated,navigate])

    useEffect(() => {
        if(isAuthenticated)
        {
            navigate('/home')
           
        }
    },[isAuthenticated,navigate])

    useEffect(() => {
        if(store.error)
        {
            setErrors(store.error)
        }
    },[store.error])

    useEffect(() => {
        if (store.errorHelper) {
            setErrorsHelper(store.errorHelper)
        }
    }, [store.errorHelper])

    const studentLoginHandler = (e) => {
        e.preventDefault();
        setIsStudentLoading(true);
        dispatch(studentLogin({registrationNumber:studentRegNum,password:studentPassword}))
    }

    const facultyLoginHandler = (e) => {
        e.preventDefault();
        setIsFacultyLoading(true);
        dispatch(facultyLogin({registrationNumber:facultyRegNum,password:facultyPassword}))
    }

    useEffect(() => {
        if(store.error || facultyAuthenticated){
            setIsFacultyLoading(false)
        }
        else{
            setIsFacultyLoading(true)
        }

    },[store.error,facultyAuthenticated])

    useEffect(() => {
        if(store.errorHelper || isAuthenticated)
        {
            setIsStudentLoading(false);
        }
        else{
            setIsStudentLoading(true);
        }

    },[store.errorHelper,isAuthenticated])

    const [demoMsg,setDemoMsg] = useState('')
    const demoLogin = async () => { setDemoMsg('Connecting to demo account...'); try{ const {data}=await axios.post('/api/admin/demo'); const id=isStudentLogin?data.student:data.faculty; if(isStudentLogin) dispatch(studentLogin({registrationNumber:id,password:data.password})); else dispatch(facultyLogin({registrationNumber:id,password:data.password})); }catch(e){ setDemoMsg('Demo login failed: '+(e.response?.data?.message||e.message||'backend unreachable')); } }
    const handleToggle = (e) => {
        e.preventDefault();
        setIsStudentLogin(prev => !prev);
    }
   

  return (
    <Container>
        <Wrapper>
            <Left>
                <Logo>Smart ERP</Logo>
                <Desc>Track your academics and stay connected with your peers</Desc>
            </Left>
            <Right>
                {
                   isStudentLogin? (
                       <LoginBox>
                           <LoginInput placeholder="Student GR Number" type="text" onChange={(e) => setStudentRegNum(e.target.value)} required/>
                           <LoginInput placeholder="Password" type="password" onChange={(e) => setStudentPassword(e.target.value)} required/>
                           <LoginButton type="submit" onClick={studentLoginHandler}>
                               Log In
                           </LoginButton>
                       <LoginInfo onClick={handleToggle}>
                           Login as Faculty?
                       </LoginInfo>
                       <LoginInfo>
                          <Link to="/forgotPassword/student">
                           Forgot Password?
                           </Link>
                       </LoginInfo>
                       </LoginBox>
                   ):(
                      <LoginBox>
                           <LoginInput placeholder="Faculty GR Number" onChange={(e) => setFacultyRegNum(e.target.value)} type="text" required/>
                           <LoginInput placeholder="Password" onChange={(e) => setFacultyPassword(e.target.value)} type="password" required/>
                           <LoginButton type="submit" onClick={facultyLoginHandler}>
                               Log In
                           </LoginButton>
                       <LoginInfo onClick={handleToggle}>
                           Login as Student?
                       </LoginInfo>
                       <LoginInfo>
                           <Link to="/forgotPassword/user">
                           Forgot Password?
                           </Link>
                       </LoginInfo>
                      </LoginBox>
                   )
                }
            <p style={{textAlign:"center"}}><button type="button" onClick={demoLogin} style={{background:"transparent",border:"1px solid #38bdf8",color:"#7dd3fc",borderRadius:999,padding:"10px 18px",fontWeight:800,cursor:"pointer"}}>Demo Login</button>{demoMsg&&<span style={{display:"block",marginTop:10,color:"#fda4af",fontSize:14}}>{demoMsg}</span>}</p><p style={{textAlign:"center"}}><a href="/register" style={{color:"#7dd3fc",fontWeight:700}}>New here? Register</a></p></Right>
        </Wrapper>
    </Container>
  )
}

export default FacultyStudentLogin
