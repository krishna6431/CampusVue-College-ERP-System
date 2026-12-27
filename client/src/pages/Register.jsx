import React,{useState} from 'react'
import styled from 'styled-components'
import axios from 'axios'
import {Link,useNavigate} from 'react-router-dom'
const C=styled.div`min-height:100vh;padding:24px;display:flex;align-items:center;justify-content:center;background:radial-gradient(900px 500px at 15% 10%,rgba(56,189,248,.35),transparent 60%),linear-gradient(135deg,#020617,#0f172a 45%,#1e3a8a);color:#e2e8f0;box-sizing:border-box`
const W=styled.div`width:min(720px,100%);background:rgba(15,23,42,.72);backdrop-filter:blur(20px);border:1px solid rgba(148,163,184,.25);border-radius:28px;padding:36px;box-shadow:0 30px 80px rgba(0,0,0,.5)`
const T=styled.h1`margin:0 0 8px;background:linear-gradient(90deg,#fff,#7dd3fc);-webkit-background-clip:text;color:transparent`
const Tabs=styled.div`display:flex;gap:10px;margin:22px 0;flex-wrap:wrap`
const Tab=styled.button`padding:11px 18px;border-radius:999px;border:1px solid rgba(148,163,184,.35);cursor:pointer;font-weight:800;color:#fff;background:${p=>p.active?'linear-gradient(90deg,#2563eb,#06b6d4)':'rgba(2,6,23,.55)'}`
const F=styled.form`display:grid;grid-template-columns:1fr 1fr;gap:14px;@media(max-width:640px){grid-template-columns:1fr}`
const I=styled.input`height:52px;border-radius:14px;border:1px solid rgba(148,163,184,.35);background:rgba(2,6,23,.55);color:#fff;padding:0 16px;box-sizing:border-box;width:100%`
const S=styled.select`height:52px;border-radius:14px;border:1px solid rgba(148,163,184,.35);background:#0f172a;color:#fff;padding:0 16px;width:100%`
const B=styled.button`grid-column:1/-1;height:54px;border:none;border-radius:14px;background:linear-gradient(90deg,#2563eb,#06b6d4);color:#fff;font-weight:900;font-size:16px;cursor:pointer`
const Msg=styled.p`grid-column:1/-1;color:#7dd3fc;text-align:center`
export default function Register(){
 const [role,setRole]=useState('student');const [form,setForm]=useState({department:'C.S.E',year:'1',section:'1'});const [msg,setMsg]=useState('');const navigate=useNavigate();
 const set=e=>setForm({...form,[e.target.name]:e.target.value});
 const submit=async e=>{e.preventDefault();setMsg('Creating account...');
  const url=role==='admin'?'/api/admin/register':role==='faculty'?'/api/faculty/register':'/api/student/register';
  try{const {data}=await axios.post(url,form);const id=data.response?.registrationNumber||data.result?.registrationNumber;setMsg(`Registered successfully. Your ID is ${id}. Redirecting to login...`);setTimeout(()=>navigate(role==='admin'?'/admin/login':'/'),1800);}
  catch(err){setMsg(err.response?.data?.message||JSON.stringify(err.response?.data||'Registration failed. Backend may be waking up, try again.'))}};
 return <C><W><T>Create CampusVue account</T><p>Register as student, faculty or first admin. Save the generated ID shown after registration.</p>
 <Tabs>{['student','faculty','admin'].map(r=><Tab key={r} type="button" active={role===r} onClick={()=>setRole(r)}>{r[0].toUpperCase()+r.slice(1)}</Tab>)}</Tabs>
 <F onSubmit={submit}>
  <I name="name" placeholder="Full name" required onChange={set}/><I name="email" type="email" placeholder="Email" required onChange={set}/>
  <S name="department" value={form.department} onChange={set}>{['C.S.E','E.C.E','I.T','Mechanical','Civil','E.E.E'].map(d=><option key={d}>{d}</option>)}</S>
  <I name="password" type="password" placeholder="Password (min 6 characters)" required minLength="6" onChange={set}/>
  {role==='student'&&<><I name="year" placeholder="Year" required onChange={set}/><I name="section" placeholder="Section" required onChange={set}/><I name="fatherName" placeholder="Father name" onChange={set}/><I name="studentMobileNumber" placeholder="Student mobile" onChange={set}/><I name="fatherMobileNumber" placeholder="Father mobile" onChange={set}/></>}
  {role==='faculty'&&<><I name="designation" placeholder="Designation" required onChange={set}/><I name="facultyMobileNumber" placeholder="Mobile number" onChange={set}/></>}
  {role==='admin'&&<I name="contactNumber" placeholder="Contact number" required onChange={set}/>}
  <B type="submit">Register as {role}</B>{msg&&<Msg>{msg}</Msg>}
 </F><p style={{textAlign:'center'}}><Link to="/" style={{color:'#7dd3fc'}}>Already registered? Login</Link> · <Link to="/admin/login" style={{color:'#7dd3fc'}}>Admin login</Link></p></W></C>
}
