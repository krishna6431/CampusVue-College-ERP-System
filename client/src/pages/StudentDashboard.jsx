import React from 'react'
import {useSelector} from 'react-redux'
import {Link,useNavigate} from 'react-router-dom'
import StudentNavbar from '../components/StudentNavbar'

import styled from 'styled-components'


const Container = styled.div`display:grid;grid-template-columns:1fr 1fr;gap:20px;width:min(1180px,100%);margin:0 auto;padding:28px 20px 48px;box-sizing:border-box;background:transparent;@media(max-width:820px){grid-template-columns:1fr;padding:18px 14px 36px}`

const Header = styled.div`display:flex;flex-direction:column;justify-content:center;align-items:center;gap:18px;padding:36px 24px;text-align:center;background:rgba(15,23,42,.66);backdrop-filter:blur(18px);border:1px solid rgba(148,163,184,.25);border-radius:24px;box-shadow:0 24px 60px rgba(0,0,0,.4);>h1{font-size:clamp(26px,4vw,38px);font-weight:900;letter-spacing:-.02em;color:#f8fafc;margin:0}>img{width:170px;height:170px;object-fit:cover;border-radius:50%;border:4px solid rgba(56,189,248,.6);box-shadow:0 16px 40px rgba(0,0,0,.45)}>a{border-radius:999px;background:linear-gradient(90deg,#2563eb,#06b6d4);font-size:15px;font-weight:700;color:#fff;text-decoration:none;padding:12px 22px;text-align:center;transition:.2s}>a:hover{filter:brightness(1.12)}`

const ProfileInfo = styled.div`display:flex;flex-direction:column;justify-content:center;gap:4px;padding:28px;background:rgba(15,23,42,.66);backdrop-filter:blur(18px);border:1px solid rgba(148,163,184,.25);border-radius:24px;box-shadow:0 24px 60px rgba(0,0,0,.4);`

const ProfileInfoItem = styled.div`display:flex;justify-content:space-between;align-items:center;gap:16px;padding:14px 6px;box-sizing:border-box;border-bottom:1px solid rgba(148,163,184,.18);>h4{color:#7dd3fc;font-size:14px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;margin:0}>p{color:#f1f5f9;font-size:15px;margin:0;text-align:right;word-break:break-word}@media(max-width:520px){flex-direction:column;align-items:flex-start;gap:4px;>p{text-align:left}}`


const StudentDashboard = () => {
    const student = useSelector((store) => store.student)
    const navigate = useNavigate();
  return (
    <>
    {
        student.isAuthenticated ? (
<>
<StudentNavbar/>
    <Container>
      <Header>
          <h1>Student Profile</h1>
          <img alt="" src={student.student.student.avatar.url} />
          <h3>{student.student.student.name}</h3>
          <h3>{student.student.student.registrationNumber}</h3>
          <Link to="/student/update">Update Profile</Link>
      </Header>
      <ProfileInfo>
          <ProfileInfoItem>
              <h4>Email</h4>
              <p>{student.student.student.email}</p>
          </ProfileInfoItem>
          <ProfileInfoItem>
              <h4>Department</h4>
              <p>{student.student.student.department}</p>
          </ProfileInfoItem>
          <ProfileInfoItem>
              <h4>Year</h4>
              <p>{student.student.student.year}</p>
          </ProfileInfoItem>
          <ProfileInfoItem>
              <h4>Mobile Number</h4>
              <p>{student.student.student.studentMobileNumber}</p>
          </ProfileInfoItem>
          <ProfileInfoItem>
              <h4>Father Name</h4>
              <p>{student.student.student.fatherName}</p>
          </ProfileInfoItem>
          <ProfileInfoItem>
              <h4>Parent Number</h4>
              <p>{student.student.student.fatherMobileNumber}</p>
          </ProfileInfoItem>
      </ProfileInfo>
    </Container>
</>
        ):(
            navigate('/')
        )
    }  
    </>
  )
}

export default StudentDashboard
