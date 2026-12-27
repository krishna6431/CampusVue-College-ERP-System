import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector} from 'react-redux'
import {useAlert} from 'react-alert'

import {Person,Dashboard,Ballot,VpnKey,ExitToApp,Group} from '@material-ui/icons'
import styled from 'styled-components'
import {facultyLogout} from '../redux/actions/facultyAction'

const Container = styled.div`position:sticky;top:0;z-index:100;width:100%;display:flex;background:rgba(2,6,23,.78);backdrop-filter:blur(18px);border-bottom:1px solid rgba(148,163,184,.22);`

const Wrapper = styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 20px;width:100%;box-sizing:border-box;flex-wrap:wrap;`

const Left = styled.div`display:flex;align-items:center;>a{text-decoration:none}`

const Logo = styled.h1`font-size:24px;font-weight:900;letter-spacing:-.02em;margin:0;cursor:pointer;background:linear-gradient(90deg,#fff,#38bdf8);-webkit-background-clip:text;background-clip:text;color:transparent;white-space:nowrap;`

const Right = styled.div`display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;@media(max-width:760px){width:100%;justify-content:flex-start;overflow-x:auto;flex-wrap:nowrap;padding-bottom:4px}`

const MenuItem = styled.div`font-size:14px;cursor:pointer;padding:8px 10px;border-radius:999px;color:#cbd5e1;position:relative;white-space:nowrap;transition:.2s;&:hover{background:rgba(56,189,248,.16);color:#fff}a{text-decoration:none;color:#fff}svg{vertical-align:middle}`


const FacultyNavbar = () => {
    const faculty = useSelector((store) => store.faculty) 
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const alert = useAlert();

    const logoutHandler = () => {
      dispatch(facultyLogout());
      alert.success("Logged Out");
      navigate('/');
    }

    const home = () => {
      navigate('/faculty')
    }

    const updateProfile = () => {
      navigate('/faculty/update')
    }

    const updatePassword = () => {
      navigate('/faculty/updatePassword')
    }

    const marksList = () => {
      navigate('/faculty/marks')
    }

    const attendance = () => {
      navigate('/faculty/attendance')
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
                     {faculty && <img alt="" onClick={home} src={faculty.faculty.faculty.avatar.url} style={{height:"28px",width:"28px",borderRadius:"50%"}}/> }
                     </MenuItem>
                     <MenuItem>
                       <Person onClick={updateProfile} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <Dashboard onClick={home} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <VpnKey onClick={updatePassword} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <Group onClick={attendance} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <Ballot onClick={marksList} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem>
                       <ExitToApp onClick={logoutHandler} style={{color:"#38bdf8"}}/>
                     </MenuItem>
                 </Right>
             </Wrapper>
         </Container>
    )
}

export default FacultyNavbar;