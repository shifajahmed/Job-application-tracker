let jobs = [

{
id:1,
company:"Mobile First Corp",
position:"React Native Developer",
location:"Remote",
type:"Full-time",
salary:"$130k - $175k",
description:"Build cross platform mobile apps.",
status:"all"
},

{
id:2,
company:"WebFlow Agency",
position:"Web Designer",
location:"Los Angeles",
type:"Part-time",
salary:"$80k - $120k",
description:"Create stunning websites.",
status:"all"
},

{
id:3,
company:"DataViz Solutions",
position:"Data Visualization Specialist",
location:"Boston",
type:"Full-time",
salary:"$125k - $165k",
description:"Turn complex data into visual insights.",
status:"all"
},

{
id:4,
company:"CloudFirst Inc",
position:"Backend Developer",
location:"Seattle",
type:"Full-time",
salary:"$140k - $190k",
description:"Develop scalable backend systems.",
status:"all"
},

{
id:5,
company:"Innovation Labs",
position:"UI/UX Engineer",
location:"Austin",
type:"Full-time",
salary:"$100k - $150k",
description:"Design beautiful user interfaces.",
status:"all"
},

{
id:6,
company:"MegaCorp Solutions",
position:"JavaScript Developer",
location:"New York",
type:"Full-time",
salary:"$130k - $170k",
description:"Build enterprise level applications.",
status:"all"
},

{
id:7,
company:"StartupXYZ",
position:"Full Stack Engineer",
location:"Remote",
type:"Full-time",
salary:"$120k - $160k",
description:"Work on fast growing startup platform.",
status:"all"
},

{
id:8,
company:"TechCorp Industries",
position:"Senior Frontend Developer",
location:"San Francisco",
type:"Full-time",
salary:"$130k - $175k",
description:"Develop scalable web applications.",
status:"all"
}

]

let currentTab="all"

const container=document.getElementById("jobsContainer")

function renderJobs(){

container.innerHTML=""

let filtered=jobs.filter(job=>{

if(currentTab==="all") return true

return job.status===currentTab

})

document.getElementById("jobCount").innerText=filtered.length+" jobs"

if(filtered.length===0){

document.getElementById("noJobs").classList.remove("hidden")

return

}else{

document.getElementById("noJobs").classList.add("hidden")

}

filtered.forEach(job=>{

const div=document.createElement("div")

div.className="bg-white p-5 rounded shadow mb-4"

div.innerHTML=`

<div class="flex justify-between">

<h3 class="font-bold text-lg">${job.company}</h3>

<button onclick="deleteJob(${job.id})">🗑</button>

</div>

<p class="text-gray-600">${job.position}</p>

<p class="text-gray-500 text-sm mb-2">
${job.location} • ${job.type} • ${job.salary}
</p>

<p class="text-gray-600 mb-3">
${job.description}
</p>

<button onclick="setInterview(${job.id})"
class="bg-green-500 text-white px-3 py-1 rounded mr-2">
Interview
</button>

<button onclick="setRejected(${job.id})"
class="bg-red-500 text-white px-3 py-1 rounded">
Rejected
</button>

`

container.appendChild(div)

})

updateDashboard()

}

function setInterview(id){

let job=jobs.find(j=>j.id===id)

job.status="interview"

renderJobs()

}

function setRejected(id){

let job=jobs.find(j=>j.id===id)

job.status="rejected"

renderJobs()

}

function deleteJob(id){

jobs=jobs.filter(job=>job.id!==id)

renderJobs()

}

function updateDashboard(){

let interview=jobs.filter(j=>j.status==="interview").length

let rejected=jobs.filter(j=>j.status==="rejected").length

document.getElementById("interviewCount").innerText=interview

document.getElementById("rejectedCount").innerText=rejected

document.getElementById("totalCount").innerText=jobs.length

}

document.querySelectorAll(".tab").forEach(tab=>{

tab.addEventListener("click",()=>{

document.querySelectorAll(".tab").forEach(t=>{

t.classList.remove("bg-blue-500","text-white")

t.classList.add("bg-gray-200")

})

tab.classList.add("bg-blue-500","text-white")

currentTab=tab.dataset.tab

renderJobs()

})

})

renderJobs()
