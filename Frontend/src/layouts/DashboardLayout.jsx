import {useEffect,useState}from'react';import {NavLink,Outlet,useNavigate}from'react-router-dom';import {FiGrid,FiBriefcase,FiShield,FiUsers,FiClipboard,FiCheckSquare,FiAlertTriangle,FiActivity,FiList,FiUpload,FiFileText,FiRefreshCw,FiSettings,FiLogOut,FiMenu,FiBell}from'react-icons/fi';import {useAuth}from'../context/AuthContext.jsx';import api from'../services/api';
const items=[
 ["Dashboard","/dashboard",FiGrid,['admin','auditor']],
 ["Organizations","/organizations",FiBriefcase,['admin']],
 ["Security Policies","/policies",FiShield,['admin']],
 ["Auditors","/auditors",FiUsers,['admin']],
 ["Assessments","/assessments",FiClipboard,['admin','auditor']],
 ["Security Checklist","/checklist",FiCheckSquare,['admin','auditor']],
 ["Audit Findings","/findings",FiAlertTriangle,['admin','auditor']],
 ["Risk Assessment","/risks",FiActivity,['admin','auditor']],
 ["Recommendations","/recommendations",FiList,['admin','auditor']],
 ["Evidence Management","/evidence",FiUpload,['admin','auditor']],
 ["Audit Reports","/reports",FiFileText,['admin','auditor']],
 ["Follow-up Tracking","/follow-up",FiRefreshCw,['admin','auditor']],
 ["Settings","/settings",FiSettings,['admin']]
];
export default function DashboardLayout(){const [collapsed,setCollapsed]=useState(false);const [open,setOpen]=useState(false);const [notificationsOpen,setNotificationsOpen]=useState(false);const [notifications,setNotifications]=useState([]);
 const {user,logout}=useAuth();const navigate=useNavigate();
 const signOut=()=>{logout();navigate('/login')};
 useEffect(()=>{if(!user)return;api.get('/notifications').then(({data})=>setNotifications(data.data||[])).catch(()=>setNotifications([]));},[user]);
 const unreadCount=notifications.filter(n=>!n.read).length;
 const openNotification=async notification=>{if(!notification.read)await api.patch(`/notifications/${notification._id}/read`).catch(()=>{});setNotifications(current=>current.map(n=>n._id===notification._id?{...n,read:true}:n));setNotificationsOpen(false);if(notification.link)navigate(notification.link);};
 const visibleItems=items.filter(([, , , roles])=>roles.includes(user?.role));
 return <div className={`app-shell ${collapsed?'collapsed':''}`}><aside className={`sidebar ${open?'mobile-open':''}`}><div className="brand"><FiShield/><span>ISCC<span className="brand-dot">.</span></span></div><nav>{visibleItems.map(([label,path,Icon])=><NavLink key={path} to={path} onClick={()=>setOpen(false)}><Icon/><span>{label}</span></NavLink>)}</nav><button className="logout" onClick={signOut}><FiLogOut/><span>Logout</span></button></aside><main><header className="topbar"><button className="icon-btn" onClick={()=>window.innerWidth<992?setOpen(!open):setCollapsed(!collapsed)}><FiMenu/></button><div className="topbar-actions" style={{position:'relative'}}><button className="notification" aria-label="Notifications" onClick={()=>setNotificationsOpen(v=>!v)}><FiBell/> {unreadCount>0&&<b>{unreadCount}</b>}</button>{notificationsOpen&&<div style={{position:'absolute',right:150,top:48,width:340,maxHeight:420,overflowY:'auto',background:'#fff',border:'1px solid #e2e8f0',borderRadius:10,boxShadow:'0 12px 30px rgba(15,23,42,.15)',zIndex:100}}><div style={{padding:'12px 14px',borderBottom:'1px solid #e2e8f0',fontWeight:700}}>Notifications</div>{notifications.length?notifications.map(n=><button key={n._id} onClick={()=>openNotification(n)} style={{display:'block',width:'100%',textAlign:'left',border:0,borderBottom:'1px solid #f1f5f9',background:n.read?'#fff':'#eff6ff',padding:'11px 14px',cursor:'pointer'}}><strong style={{display:'block',fontSize:13}}>{n.title}</strong><span style={{display:'block',fontSize:12,color:'#64748b',marginTop:3}}>{n.message}</span></button>):<div style={{padding:20,textAlign:'center',color:'#64748b',fontSize:13}}>No notifications</div>}</div>}<div className="avatar">{user?.fullName?.[0]||'U'}</div><div><strong>{user?.fullName}</strong><small>{user?.role}</small></div></div></header><section className="page-content"><Outlet/></section></main></div>}
