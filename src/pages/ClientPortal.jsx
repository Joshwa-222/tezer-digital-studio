import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { LogOut, UserRound, ShieldCheck } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
export default function ClientPortal() {
 const {user,profile,signOut}=useAuth(),navigate=useNavigate();
 async function logout(){await signOut();navigate("/",{replace:true});}
 return <div className="page-shell container"><SectionHeading eyebrow="CLIENT WORKSPACE" title={`Welcome, ${profile?.displayName||user?.displayName||"client"}.`} text="Your secure client area is active. Project tracking, invoices, and messages will be added in their dedicated phases."/>
 <div className="portal-grid"><article className="portal-card"><UserRound/><span className="eyebrow">ACCOUNT</span><h3>{profile?.displayName||user?.displayName||"Client"}</h3><p>{user?.email}</p></article><article className="portal-card"><ShieldCheck/><span className="eyebrow">ACCESS LEVEL</span><h3>Client account</h3><p>Your account has standard client permissions.</p></article></div>
 <div className="notice-panel portal-notice"><h3>Project workspace is being built.</h3><p>There are no project records or invoices to display yet. Future portal queries will be restricted to records belonging to your account.</p><button className="button" onClick={logout}>Sign out <LogOut size={16}/></button></div></div>;
}