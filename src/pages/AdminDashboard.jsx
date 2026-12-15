import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, LogOut } from "lucide-react";
import SectionHeading from "../components/ui/SectionHeading.jsx";
export default function AdminDashboard() {
 const {user,signOut}=useAuth(),navigate=useNavigate();
 async function logout(){await signOut();navigate("/",{replace:true});}
 return <div className="page-shell container"><SectionHeading eyebrow="RESTRICTED · ADMIN" title="Studio administration." text="This route is protected by the Firebase Authentication admin custom claim."/>
 <div className="notice-panel admin-panel"><ShieldCheck size={28}/><h3>Administrator session verified</h3><p>Signed in as {user?.email}. Authorization comes from a verified ID-token claim, not a user-editable profile field.</p><p className="form-hint">Customer management, project workflows, and payment review are scheduled for later phases.</p><button className="button" onClick={logout}>Sign out <LogOut size={16}/></button></div></div>;
}