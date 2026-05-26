let chart;
const token = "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"; 

function getHeaders() {
  return token
    ? { Authorization: `token ${token}` }
    : {};
}

function getUser() {
  let username = document.getElementById("username").value.trim();

  if (!username) {
    alert("Enter username");
    return;
  }

  document.getElementById("profile").innerHTML = "Loading...";
  document.getElementById("repos").innerHTML = "";

 
  fetch(`https://api.github.com/users/${username}`, {
    headers: getHeaders()
  })
    .then(res => {
      if (!res.ok) throw new Error("User API error");
      return res.json();
    })
    .then(data => {

      if (!data.login) {
        document.getElementById("profile").innerHTML = "❌ User not found";
        return;
      }

      document.getElementById("profile").innerHTML = `
        <div class="profile-card">
          <img src="${data.avatar_url}" width="80">
          <h2>${data.name || data.login}</h2>
          <p>${data.bio || "No bio"}</p>

          <div class="stats">
            <span>Repos: ${data.public_repos}</span>
            <span>Followers: ${data.followers}</span>
            <span>Following: ${data.following}</span>
          </div>

          <a href="${data.html_url}" target="_blank">GitHub Profile</a>
        </div>
      `;
    })
    .catch(err => {
      document.getElementById("profile").innerHTML =
        " Error loading user data";
    });

  
  fetch(`https://api.github.com/users/${username}/repos`, {
    headers: getHeaders()
  })
    .then(res => {
      if (!res.ok) throw new Error("Repo API error");
      return res.json();
    })
    .then(repos => {

      if (!Array.isArray(repos)) {
        document.getElementById("repos").innerHTML =
          "No repositories found";
        return;
      }

      let langCount = {};
      let repoHTML = "<h2>⭐ Top Repositories</h2>";

      
      let topRepos = repos
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 3);

      if (topRepos.length === 0) {
        repoHTML += "<p>No repositories available</p>";
      }

      topRepos.forEach(repo => {
        repoHTML += `
          <div class="repo-card">
            <h3>${repo.name}</h3>
            <p> ${repo.stargazers_count}</p>
            <p>${repo.language || "No language"}</p>
          </div>
        `;
      });

      document.getElementById("repos").innerHTML = repoHTML;

      
      repos.forEach(repo => {
        let lang = repo.language || "Other";
        langCount[lang] = (langCount[lang] || 0) + 1;
      });

      
      let maxLang = "No data";

      if (Object.keys(langCount).length > 0) {
        maxLang = Object.keys(langCount).reduce((a, b) =>
          langCount[a] > langCount[b] ? a : b
        );
      }

      document.getElementById("profile").innerHTML += `
        <div class="popular-lang">Most Used: ${maxLang}</div>
      `;

      
      if (Object.keys(langCount).length > 0) {
        createChart(langCount);
      }
    })
    .catch(err => {
      document.getElementById("repos").innerHTML =
        " Error loading repositories";
    });
}


function createChart(langCount) {
  let labels = Object.keys(langCount);
  let values = Object.values(langCount);

  let colors = [
    "#ff6384", "#36a2eb", "#ffce56",
    "#4bc0c0", "#9966ff", "#ff9f40"
  ];

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("myChart"), {
    type: "pie",
    data: {
      labels: labels,
      datasets: [{
        data: values,
        backgroundColor: colors
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          labels: {
            color: "white"
          }
        }
      }
    }
  });
}