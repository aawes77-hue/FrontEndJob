async function loadJobs() {
    const response = await fetch("http://localhost:5000/api/Jobs");
    const jobs = await response.json();

    let output = "";
    jobs.forEach(job => {
        output += `<li>${job.title} - ${job.status}</li>`;
    });

    document.getElementById("jobList").innerHTML = output;
}

async function addJob() {
    const job = {
        title: "Frontend Test",
        description: "Added from HTML UI",
        status: "Open",
        assignedTo: "User1",
        deadline: "2025-09-01T00:00:00Z"
    };

    await fetch("http://localhost:5000/api/Jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(job)
    });

    alert("Job Added!");
    loadJobs(); // refresh list
}
