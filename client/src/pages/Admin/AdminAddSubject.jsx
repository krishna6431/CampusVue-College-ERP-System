import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {useAlert} from 'react-alert';

import AdminNavbar from '../../components/AdminNavbar'
import styled from 'styled-components'
import {adminAddSubject} from '../../redux/actions/adminAction'

import {Class,MailOutline,Phone,SupervisorAccount,CalendarToday,} from '@material-ui/icons'

const Container = styled.div`
width:100vw;
height:100vh;
max-width:100%;
display:flex;
justify-content:center;
align-items: center;
background:transparent;
`

const ProfileBox = styled.div` 
background:rgba(15,23,42,.78);backdrop-filter:blur(16px);color:#e2e8f0;
width:25vw;
height:70vh;
box-sizing:border-box;
`

const ProfileHeader = styled.h1` 
text-align:center;
color:#38bdf8;
font:400 1.3vmax;
padding:1.3vmax;
border-bottom:1px solid #38bdf8;
width:50%;
margin:auto;
`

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

const AdminAddSubject = () => {
 
      const admin = useSelector((state) => state.admin);
      const dispatch = useDispatch();
      const navigate = useNavigate();
      const alert = useAlert();

    const [subjectName, setSubjectName] = useState('')
    const [subjectCode, setSubjectCode] = useState('')
    const [totalLectures, setTotalLectures] = useState('')
    const [department, setDepartment] = useState('')
    const [year, setYear] = useState('')

    const formHandler = (e) => {
      e.preventDefault();
      dispatch(adminAddSubject({
          department,
          year,
          subjectCode,
          subjectName,
          totalLectures,
      }));

      alert.success("Subject Registration Successful");
      navigate('/admin/subjects')

    }

    return(
        <>
        {
            admin.isAuthenticated?(
                <>
                <AdminNavbar/>
                <Container>
                 <ProfileBox>
                     <ProfileHeader>
                         Add Subject
                     </ProfileHeader>
                     <ProfileForm encType='multiform/form-data' onSubmit={formHandler}>
                         <ProfileEmail>
                         <MailOutline/>
                             <ProfileInput type="text" placeholder="Subject Name" required  value={subjectName} onChange={(e) => setSubjectName(e.target.value)}/>
                         </ProfileEmail>
                         <ProfilePhone>
                             <Phone/>
                             <ProfileInput type="text" placeholder="Subject Code" required  value={subjectCode} onChange={(e) => setSubjectCode(e.target.value)}/>
                         </ProfilePhone>
                         <ProfileName>
                             <SupervisorAccount/>
                             <ProfileInput type="text" placeholder="Total Lectures" required  value={totalLectures} onChange={(e) => setTotalLectures(e.target.value)}/>
                         </ProfileName>
                         <ProfileName>
                             <Class/>
                             <select onChange={(e) => setDepartment(e.target.value)}>
                                 <option>Department</option>
                                 <option>C.S.E</option>
                                 <option>I.T</option>
                                 <option>Mechanical</option>
                                 <option>Civil</option>
                                 <option>E.C.E</option>
                             </select>
                         </ProfileName>
                         <ProfileName>
                             <CalendarToday/>
                             <select onChange={(e) => setYear(e.target.value)}>
                                 <option>Year</option>
                                 <option>1</option>
                                 <option>2</option>
                                 <option>3</option>
                                 <option>4</option>
                             </select>
                         </ProfileName>
                         <ProfileButton type="submit">
                             Add Subject
                         </ProfileButton>
                     </ProfileForm>
                 </ProfileBox>
             </Container>
                </>
            ):(
                navigate('/admin/login')
            )
        }
        </>
          
    )
}

export default AdminAddSubject;