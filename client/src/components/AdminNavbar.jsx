import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch} from 'react-redux'

import {PersonAdd,LibraryAdd, HowToReg,Person,ExitToApp,Group,LibraryBooks} from '@material-ui/icons'
import styled from 'styled-components'

import {adminLogout} from '../redux/actions/adminAction'

const Container = styled.div`position:sticky;top:0;z-index:100;width:100%;display:flex;background:rgba(2,6,23,.78);backdrop-filter:blur(18px);border-bottom:1px solid rgba(148,163,184,.22);`

const Wrapper = styled.div`display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 20px;width:100%;box-sizing:border-box;flex-wrap:wrap;`

const Left = styled.div`display:flex;align-items:center;>a{text-decoration:none}`

const Logo = styled.h1`font-size:24px;font-weight:900;letter-spacing:-.02em;margin:0;cursor:pointer;background:linear-gradient(90deg,#fff,#38bdf8);-webkit-background-clip:text;background-clip:text;color:transparent;white-space:nowrap;`

const Right = styled.div`display:flex;align-items:center;justify-content:flex-end;gap:6px;flex-wrap:wrap;@media(max-width:760px){width:100%;justify-content:flex-start;overflow-x:auto;flex-wrap:nowrap;padding-bottom:4px}`

const MenuItem = styled.div`font-size:14px;cursor:pointer;padding:8px 10px;border-radius:999px;color:#cbd5e1;position:relative;white-space:nowrap;transition:.2s;&:hover{background:rgba(56,189,248,.16);color:#fff}a{text-decoration:none;color:#fff}svg{vertical-align:middle}`


const AdminNavbar = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const logoutHandler = () => {
      dispatch(adminLogout());
      alert.success("Logged Out");
      navigate('/admin/login');
    }


    const AddStudent = () => {
      navigate('/admin/add/students')
    }

    const AddFaculty = () => {
      navigate('/admin/add/faculties')
    }

    const AddSubject = () => {
      navigate('/admin/add/subjects')
    }

    const GetStudent = () => {
      navigate('/admin/students')
    }

    const GetFaculty = () => {
      navigate('/admin/faculties')
    }

    const GetSubject = () => {
      navigate('/admin/subjects')
    }

    


    return(
         <Container>
             <Wrapper>
                 <Left>
                     <Link to="/admin">
                         <Logo>ERP</Logo>
                     </Link>
                 </Left>
                 <Right>
                     <MenuItem onClick={AddStudent}>
                       <PersonAdd style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem onClick={AddFaculty}>
                       <HowToReg style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem onClick={AddSubject}>
                       <LibraryAdd style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem onClick={GetStudent}>
                       <Person style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem onClick={GetFaculty}>
                       <Group style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem onClick={GetSubject}>
                       <LibraryBooks style={{color:"#38bdf8"}}/>
                     </MenuItem>
                     <MenuItem onClick={logoutHandler}>
                       <ExitToApp style={{color:"#38bdf8"}}/>
                     </MenuItem>
                 </Right>
             </Wrapper>
         </Container>
    )
}

export default AdminNavbar;