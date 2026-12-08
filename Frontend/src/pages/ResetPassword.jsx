import {useState}from'react';
import {Link,useParams,useNavigate}from'react-router-dom';
import toast,{Toaster}from'react-hot-toast';
import api from '../services/api';

export default function ResetPassword(){
 const {token}=useParams();
 const navigate=useNavigate();
 const [password,setPassword]=useState('');
 const [confirmPassword,setConfirmPassword]=useState('');
 const [loading,setLoading]=useState(false);
 const submit=async event=>{
  event.preventDefault();
  if(password.length<8)return toast.error('Password must be at least 8 characters');
  if(password!==confirmPassword)return toast.error('Passwords do not match');
  setLoading(true);
  try{
   await api.post(`/auth/reset-password/${token}`,{password});
   toast.success('Password reset successful');
   setTimeout(()=>navigate('/login'),500);
  }catch(error){toast.error(error.message||'Unable to reset password')}
  finally{setLoading(false)}
 };
 return <div className="login-page"><Toaster/><form className="login-card" onSubmit={submit}><h4>Reset Password</h4><p className="text-muted">Enter and confirm your new password.</p><label className="form-label">New password</label><input className="form-control mb-3" type="password" value={password} onChange={event=>setPassword(event.target.value)} required/><label className="form-label">Confirm password</label><input className="form-control mb-3" type="password" value={confirmPassword} onChange={event=>setConfirmPassword(event.target.value)} required/><button className="btn btn-primary w-100" disabled={loading}>{loading?'Resetting...':'Reset Password'}</button><Link className="d-block text-center mt-3" to="/login">Back to login</Link></form></div>
}
