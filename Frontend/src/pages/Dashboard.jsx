import {useEffect,useState}from'react';
import {useNavigate}from'react-router-dom';
import api from'../services/api';
import {FiBriefcase,FiShield,FiClipboard,FiCheckCircle,FiXCircle,FiAlertTriangle}from'react-icons/fi';
import{Chart as ChartJS,ArcElement,BarElement,CategoryScale,LinearScale,PointElement,LineElement,Tooltip,Legend}from'chart.js';
import{Doughnut,Bar,Line}from'react-chartjs-2';
ChartJS.register(ArcElement,BarElement,CategoryScale,LinearScale,PointElement,LineElement,Tooltip,Legend);

export default function Dashboard(){
 const[stats,setStats]=useState({});
 const[findings,setFindings]=useState([]);
 const[recommendations,setRecommendations]=useState([]);
 const[chartData,setChartData]=useState(null);
 const[chartLoading,setChartLoading]=useState(true);
 const[chartError,setChartError]=useState('');
 const nav=useNavigate();
 useEffect(()=>{api.get('/assessments/dashboard/stats').then(r=>setStats(r.data.data)).catch(()=>setStats({}));api.get('/findings').then(r=>setFindings(r.data.data.slice(0,5))).catch(()=>setFindings([]));api.get('/recommendations').then(r=>setRecommendations(r.data.data.slice(0,5))).catch(()=>setRecommendations([]));api.get('/dashboard/charts').then(r=>{setChartData(r.data.data);setChartError('')}).catch(()=>setChartError('Unable to load dashboard charts.')).finally(()=>setChartLoading(false))},[]);
 const cards=[["Total Organizations",stats.totalOrganizations||0,FiBriefcase],["Total Policies",stats.totalPolicies||0,FiShield],["Total Assessments",stats.totalAssessments||0,FiClipboard],["Compliant Policies",stats.compliantPolicies||0,FiCheckCircle],["Non-Compliant",stats.nonCompliantPolicies||0,FiXCircle],["Critical Risks",stats.criticalRisks||0,FiAlertTriangle]];
 const riskLabels=['Low','Medium','High','Critical'];
 const riskRows=chartData?.riskDistribution||[];
 const riskCounts=riskLabels.map(level=>riskRows.find(row=>row.level===level)?.count||0);
 const monthlyRows=chartData?.monthlyAssessmentActivity||[];
 return <>
  <div className="page-head"><div><h2>Security Compliance Dashboard</h2><small className="text-muted">Overview of audit posture and compliance</small></div><div className="d-flex gap-2 flex-wrap"><button className="btn btn-primary btn-sm" onClick={()=>nav('/organizations')}>+ Organization</button><button className="btn btn-primary btn-sm" onClick={()=>nav('/assessments')}>+ Assessment</button></div></div>
  <div className="cards">{cards.map(([name,value,Icon])=><div className="stat-card" key={name}><Icon/><label>{name}</label><strong>{value}</strong></div>)}</div>
  <div className="row g-3 mt-2">
   <div className="col-lg-4"><div className="panel"><h6>Compliance Overview</h6><Doughnut data={{labels:['Compliant','Non-Compliant'],datasets:[{data:[stats.compliantPolicies||0,stats.nonCompliantPolicies||0],backgroundColor:['#22c55e','#ef4444']}]}}/></div></div>
   <div className="col-lg-4"><div className="panel"><h6>Risk Distribution</h6>{chartLoading?<p className="text-muted">Loading...</p>:chartError?<p className="text-danger">{chartError}</p>:<Bar data={{labels:riskLabels,datasets:[{label:'Risks',data:riskCounts,backgroundColor:['#22c55e','#f59e0b','#ef4444','#7f1d1d']}]}} options={{plugins:{legend:{display:false}}}}/>}</div></div>
   <div className="col-lg-4"><div className="panel"><h6>Monthly Assessment Activity</h6>{chartLoading?<p className="text-muted">Loading...</p>:chartError?<p className="text-danger">{chartError}</p>:<Line data={{labels:monthlyRows.map(row=>row.label),datasets:[{label:'Assessments',data:monthlyRows.map(row=>row.count),borderColor:'#2563eb',tension:.4}]}}/>}</div></div>
  </div>
  <div className="row g-3 mt-2">
   <div className="col-lg-6"><div className="panel"><h6>Recent Findings</h6>{findings.length?findings.map(f=><div className="d-flex justify-content-between border-bottom py-2" key={f._id}><span>{f.title}</span><span className="badge bg-danger">{f.riskLevel}</span></div>):<p className="text-muted mb-0">No findings available.</p>}</div></div>
   <div className="col-lg-6"><div className="panel"><h6>Recent Recommendations</h6>{recommendations.length?recommendations.map(r=><div className="d-flex justify-content-between border-bottom py-2" key={r._id}><span>{r.description}</span><span className="text-muted">{r.status}</span></div>):<p className="text-muted mb-0">No recommendations available.</p>}</div></div>
  </div>
 </>;
}
