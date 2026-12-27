import React, {useEffect} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector} from 'react-redux'
import {useAlert} from 'react-alert'

import {Person,Dashboard,Ballot,VpnKey,ExitToApp,Group,Chat,Search} from '@material-ui/icons'
import styled from 'styled-components'

import {studentLogout,newerChats,previousChats} from '../redux/actions/studentAction'

const Container = styled.div`position:sticky;top:0;z-index:100;width:100%;display:flex;background:rgba(2,6,23,.78);backdrop-filter:blur(18px);border-bottom:1px solid rgba(148,163,184,.22);`

const Wrapper = styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 20px;width:100%;box-sizing:border-box;flex-wrap:wrap;`

const Left = styled.div`display:flex;align-items:center;>a{text-decoration:none}`

const Logo = styled.h1`font-size:24px;font-weight:900;letter-spacing:-.02em;margin:0;cursor:pointer;background:linear-gradient(90deg,#fff,#38bdf8);-webkit-background-clip:text;background-clip:text;color:transparent;white-space:nowrap;`

const Right = styled.div`display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;@media(max-width:760px){width:100%;justify-content:flex-start;overflow-x:auto;flex-wrap:nowrap;padding-bottom:4px}`

const MenuItem = styled.div`font-size:14px;cursor:pointer;padding:8px 10px;border-radius:999px;color:#cbd5e1;position:relative;white-space:nowrap;transition:.2s;&:hover{background:rgba(56,189,248,.16);color:#fff}a{text-decoration:none;color:#fff}svg{vertical-align:middle}`
const IconBadge = styled.span`min-width:16px;height:16px;padding:0 4px;background:#f43f5e;border-radius:999px;color:#fff;position:absolute;top:0;right:0;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;`



const StudentNavbar = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const alert = useAlert();
  
    const student = useSelector((store) => store.student)
    
    useEffect(() => {
      dispatch(newerChats(student.student.student.name));
      dispatch(previousChats(student.student.student.name));
    },[dispatch, student.newerChats.length, student.student.student.name])

    const logoutHandler = () => {
      dispatch(studentLogout());
      navigate('/');
      alert.success("Student Logout Successful");
    }

    const home = () => {
      navigate('/home')
    }

    const updateProfile = () => {
      navigate('/student/update')
    }

    const updatePassword = () => {
      navigate('/student/updatePassword')
    }

    const subjectList = () => {
      navigate('/student/subjects')
    }

    const marksList = () => {
      navigate('/student/performance')
    }

    const attendance = () => {
      navigate('/student/attendance')
    }
  
    const searchStudent = () => {
      navigate('/student/search')
    }

    const chatList = () => {
      navigate('/student/chatList')
    }

    return(
         <Container>
             <Wrapper>
                 <Left>
                     <Link to="/">
                         <Logo>ERP</Logo>
                     </Link>
                 </Left>
                 <Right>
                     <MenuItem>
                     {student && <img alt="" onClick={home} src={student.student.student.avatar.url} style={{height:"28px",width:"28px",borderRadius:"50%"}}/> }
                     </MenuItem>
                     <MenuItem>
                       <Person onClick={updateProfile} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <Dashboard onClick={marksList} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <VpnKey onClick={updatePassword} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <Search onClick={searchStudent} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <Group onClick={attendance} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <Ballot onClick={subjectList} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       
                          <Chat onClick={chatList} style={{color:"#38bdf8"}}/>
                          <IconBadge>{student.newerChats.length}</IconBadge>
                       
                     </MenuItem>
                     <MenuItem>
                       <ExitToApp onClick={logoutHandler} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                 </Right>
             </Wrapper>
         </Container>
    )
}

export default StudentNavbar;