import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LockKeyhole } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import { useAuth } from "../context/AuthContext.jsx";
export default function Login() {
 const {signIn,configured}=useAuth(), navigate=useNavigate(), location=useLocation();
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[error,setError]=useState(""),[busy,setBusy]=useState(false);
 async function submit(e){e.preventDefault();setError("");setBusy(true);try{await signIn(email,password);navigate(location.state?.from||"/portal",{replace:true});}catch(err){setError(err.code==="auth/invalid-credential"?"Email or password is incorrect.":err.message||"Unable to sign in.");}finally{setBusy(false);}}
 return <div className="page-shell container narrow-page"><SectionHeading eyebrow="CLIENT AREA" title="Welcome back." text="Sign in to follow your project, review updates, and manage your account."/><form className="auth-card" onSubmit={submit}>
 {!configured&&<p className="form-notice">Firebase is not configured. Add your Firebase Web App settings to .env to enable sign-in.</p>}
 <label>Email address<input type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
 <label>Password<input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password"/></label>
 {error&&<p className="form-error" role="alert">{error}</p>}
 <button className="button" type="submit" disabled={!configured||busy}>{busy?"Signing in…":"Sign in"} <LockKeyhole size={16}/></button>
 <p className="auth-foot">New to TEZER? <Link to="/register">Create a client account</Link></p>
 </form></div>;
}