import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { useAuth } from "../context/AuthContext.jsx";
export default function Register() {
 const {signUp,configured}=useAuth(),navigate=useNavigate();
 const [name,setName]=useState(""),[email,setEmail]=useState(""),[password,setPassword]=useState(""),[confirm,setConfirm]=useState(""),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();setError("");setNotice("");if(password!==confirm){setError("The passwords do not match.");return;}if(password.length<8){setError("Use a password with at least 8 characters.");return;}setBusy(true);try{await signUp({displayName:name,email,password});setNotice("Your account has been created. Check your inbox for the email verification link. You can continue to the client portal.");}catch(err){setError(err.code==="auth/email-already-in-use"?"An account already exists for this email.":err.message||"Unable to create your account.");}finally{setBusy(false);}}
 return <div className="page-shell container narrow-page"><SectionHeading eyebrow="CLIENT AREA" title="Create your account." text="Register to access your project updates and client workspace."/><form className="auth-card" onSubmit={submit}>
 {!configured&&<p className="form-notice">Firebase is not configured. Add Firebase settings to .env before registration.</p>}
 <label>Full name<input required maxLength="80" autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label>
 <label>Email address<input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
 <label>Password<input type="password" required minLength="8" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
 <label>Confirm password<input type="password" required minLength="8" autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} placeholder="Repeat your password"/></label>
 <p className="form-hint">Public registration creates a client account only. Administrator permissions are assigned separately by a trusted operator.</p>
 {error&&<p className="form-error" role="alert">{error}</p>}{notice&&<p className="form-success" role="status">{notice} <Link to="/portal">Open portal</Link></p>}
 <button className="button" type="submit" disabled={!configured||busy}>{busy?"Creating account…":"Create account"} <UserPlus size={16}/></button>
 <p className="auth-foot">Already registered? <Link to="/login">Sign in</Link></p>
 </form></div>;
}