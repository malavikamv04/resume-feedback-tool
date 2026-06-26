import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer
} from "recharts";

const data=[

{
month:"Jan",
score:65
},

{
month:"Feb",
score:70
},

{
month:"Mar",
score:82
},

{
month:"Apr",
score:88
}

];

function Dashboard(){

return(

<div className="p-10">

<h1 className="text-4xl font-bold">
Dashboard
</h1>

<div className="grid md:grid-cols-3 gap-6 mt-8">

<div className="bg-white rounded-xl shadow p-6">

<h2>Total Uploads</h2>

<p className="text-5xl">
12
</p>

</div>

<div className="bg-white rounded-xl shadow p-6">

<h2>Average Score</h2>

<p className="text-5xl">
81%
</p>

</div>

<div className="bg-white rounded-xl shadow p-6">

<h2>Feedback Generated</h2>

<p className="text-5xl">
46
</p>

</div>

</div>

<div className="bg-white p-6 rounded-xl shadow mt-10">

<h2 className="text-2xl mb-5">
Score Analytics
</h2>

<div style={{width:"100%",height:300}}>

<ResponsiveContainer>

<BarChart data={data}>

<XAxis dataKey="month"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="score"/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

</div>

)

}

export default Dashboard;