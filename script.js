document.getElementById("portfolioForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const about = document.getElementById("about").value;
  const skills = document.getElementById("skills").value.split(',').map(skill => skill.trim());
  const projects = document.getElementById("projects").value;

  const htmlContent = `
    <html>
    <head><title>${name}'s Portfolio</title></head>
    <body>
      <h1>${name}</h1>
      <p><strong>Email:</strong> ${email}</p>
      <h2>About Me</h2>
      <p>${about}</p>
      <h2>Skills</h2>
      <ul>${skills.map(skill => `<li>${skill}</li>`).join('')}</ul>
      <h2>Projects</h2>
      <p>${projects}</p>
    </body>
    </html>
  `;

  document.getElementById("portfolioOutput").innerHTML = htmlContent;
  document.getElementById("downloadBtn").style.display = "inline-block";

  document.getElementById("downloadBtn").onclick = function() {
    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name}_portfolio.html`;
    a.click();
  };
});
