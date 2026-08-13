export async function analyzeResume(file) {
  const formData = new FormData();

  formData.append("resume", file);

  const response = await fetch(
    "http://localhost:5000/api/resume/analyze",
    {
      method: "POST",
      body: formData,
    }
  );

  if (!response.ok) {
    throw new Error("Resume analysis failed");
  }

  return await response.json();
}