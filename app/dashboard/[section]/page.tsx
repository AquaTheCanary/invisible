import Dashboard from "@/components/Dashboard";
const allowed=["projects","deployments","services","builds","logs","domains","environment","storage","usage"];
export default async function SectionPage({params}:{params:Promise<{section:string}>}){const {section}=await params;if(!allowed.includes(section))return <Dashboard/>;return <Dashboard/>;}
