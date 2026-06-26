import {useEffect,useState}
from "react";

import API from "../services/api";

function AdminDashboard(){

const [stats,setStats]=useState({});

useEffect(()=>{

fetchStats();

},[]);

const fetchStats=async()=>{

const {data}=await API.get(
"/admin/dashboard"
);

setStats(data);

};

return(

<div className="p-10">

<h1 className="text-4xl mb-8">
Admin Dashboard
</h1>

<div className="grid grid-cols-2 gap-5">

<div className="bg-white p-6 rounded">

<h2>Total Users</h2>

<p className="text-5xl">
{stats.users}
</p>

</div>

<div className="bg-white p-6 rounded">

<h2>Total Resumes</h2>

<p className="text-5xl">
{stats.resumes}
</p>

</div>

</div>

</div>

)

}

export default AdminDashboard;