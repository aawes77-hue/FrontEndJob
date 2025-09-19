const JOBS_API_URL = "https://localhost:5001/api/Jobs";
const APPLICATIONS_API_URL = "https://localhost:5001/api/applications";


// ✅ Get all jobs (Candidate Dashboard)
export async function getAllJobs() {
  try {
    const response = await fetch(`${JOBS_API_URL}/list`);
    if (!response.ok) throw new Error(`Failed to fetch jobs: ${response.status}`);
    return await response.json();
  } catch (err) {
    console.error("Error fetching jobs:", err.message);
    return [];
  }
}

// ✅ Create Job (Admin)
export async function createJob(jobData) {
  try {
    const response = await fetch(`${JOBS_API_URL}/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(jobData),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to post job: ${response.status} - ${errorText}`);
    }

    return await response.json();
  } catch (err) {
    console.error("❌ Error posting job:", err);
    throw err;
  }
}

// ✅ Apply to a job
export async function applyToJob(applicationData) {
  try {
    const response = await fetch(APPLICATIONS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(applicationData),
    });

    if (!response.ok) throw new Error(`Failed to apply: ${response.status}`);

    return await response.json();
  } catch (err) {
    console.error("Error applying to job:", err.message);
    throw err;
  }
}

// ✅ Get my applications
export async function getMyApplications(userId) {
  try {
    const response = await fetch(`${APPLICATIONS_API_URL}/user/${userId}`);
    if (!response.ok) throw new Error(`Failed to fetch applications: ${response.status}`);
    return await response.json();
  } catch (err) {
    console.error("Error fetching applications:", err.message);
    return [];
  }
}
