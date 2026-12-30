// DevConnect
// There is no server yet. Example people are written below, and anything
// you add is kept in this browser with localStorage.

// ---------- 1. Example data ----------

const skills = ["Frontend", "HTML and CSS", "JavaScript", "React", "Node.js", "Python",
  "Machine learning", "Java", "C++", "MongoDB", "UI design"];

const people = [
  {
    id: 1, name: "Aditya Raghunath Singh", year: "2nd year, Computer Science and Engineering, NIT Sikkim", free: "Free now",
    skills: ["Frontend", "React", "JavaScript", "HTML and CSS"], role: "Frontend developer",
    about: "I have built the frontend for two college event sites. I am looking for a hackathon team that already has a backend person.",
    projects: [
      { title: "FestBoard", text: "Schedule and results for the college fest.", role: "Built the frontend" },
      { title: "SplitEasy", text: "Split a shared bill between friends.", role: "Solo project" }
    ]
  },
  {
    id: 2, name: "Priyanshu Singh", year: "2nd year, Computer Science and Engineering, NIT Sikkim", free: "Free now",
    skills: ["Python", "Machine learning"], role: "ML developer",
    about: "I train small models and put them behind an API that others can use. I would enjoy a project with real users.",
    projects: [{ title: "LeafCheck", text: "Spot plant disease from a photo of a leaf.", role: "Trained the model" }]
  },
  {
    id: 3, name: "Sajal Verma", year: "2nd year, Computer Science and Engineering, NIT Sikkim", free: "Free on weekends",
    skills: ["Frontend", "React", "Node.js", "MongoDB"], role: "Frontend developer",
    about: "I am learning full-stack by building. I can take the login and the data parts of a small website.",
    projects: [{ title: "BookSwap", text: "Exchange used textbooks inside the hostel.", role: "Built it with one friend" }]
  },
  {
    id: 4, name: "Ansh Verma", year: "2nd year, Computer Science and Engineering, NIT Sikkim", free: "Free now",
    skills: ["Node.js", "MongoDB", "Java"], role: "Backend developer",
    about: "I design the data first and keep the server simple. Happy to help first-time teams plan their work.",
    projects: [{ title: "QueueLess", text: "Order from the canteen without standing in line.", role: "Built the server" }]
  },
  {
    id: 5, name: "Piyush Singh", year: "2nd year, Computer Science and Engineering, NIT Sikkim", free: "Free on weekends",
    skills: ["UI design", "HTML and CSS"], role: "Designer",
    about: "I turn a rough idea into screens people understand, then test them with five students before anyone writes code.",
    projects: [{ title: "HostelHelp", text: "Report a repair and see when it gets fixed.", role: "Designed all screens" }]
  },
  {
    id: 6, name: "Kumar Saket", year: "2nd year, Computer Science and Engineering, NIT Sikkim", free: "Free now",
    skills: ["Frontend", "HTML and CSS", "JavaScript", "React"], role: "Frontend developer",
    about: "I finished my first three web pages this term. I can take small tasks and I reply quickly.",
    projects: [{ title: "My first portfolio", text: "A one-page site about me and my work.", role: "Solo project" }]
  }
];

const exampleProfile = {
  name: "Aman Raj", course: "2nd year, Computer Science and Engineering, NIT Sikkim", free: "Free now",
  about: "I work on frontend and machine learning. I would like to join a hackathon team.",
  skills: ["Frontend", "Machine learning"]
};

const exampleProjects = [
  { title: "CampusRide", text: "Share auto rides from college to the station.", need: "Frontend developer" },
  { title: "StudyCircle", text: "Find people revising the same subject tonight.", need: "Backend developer" }
];

const exampleReceived = [
  { title: "Sajal Verma wants you on BookSwap", role: "Designer", note: "We have the server ready and need someone to design the pages.", status: "Waiting for your answer" },
  { title: "Ansh Verma wants you on QueueLess", role: "Frontend developer", note: "We are entering the campus hackathon and need one more person for the React side.", status: "Waiting for your answer" }
];

// ---------- 2. Small helpers ----------

// Finds one element by its id
function get(id) {
  return document.getElementById(id);
}

// Reads something saved in this browser, or gives back the example
function load(key, example) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : example;
}

// Saves something in this browser
function save(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// Makes a new element, such as <p class="small">text</p>
function make(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text || "";
  if (className) element.className = className;
  return element;
}

// ---------- 3. Code for each page ----------
// Every page loads this file, so each part first checks
// that it is on the right page.

// About page: contact form
if (get("contact-form")) {
  get("contact-form").addEventListener("submit", function (event) {
    event.preventDefault(); // stops the page from reloading
    get("contact-result").textContent = "Thank you. This is a demo, so the message was not really sent.";
    event.target.reset();
  });
}

// Log in page: switch between the two forms
if (get("signup-form")) {
  function showLogin(yes) {
    get("login-form").hidden = !yes;
    get("signup-form").hidden = yes;
  }
  get("show-login").addEventListener("click", function () { showLogin(true); });
  get("show-signup").addEventListener("click", function () { showLogin(false); });

  // The password is not checked or saved. Real login needs a server.
  get("signup-form").addEventListener("submit", function (event) {
    event.preventDefault();
    // A new person starts with an empty profile and no projects
    save("myProfile", { name: get("signup-name").value.trim(), course: "", free: "Free now", about: "", skills: [] });
    save("projects", []);
    save("received", []);
    save("sent", []);
    location.href = "edit-profile.html";
  });
  get("login-form").addEventListener("submit", function (event) {
    event.preventDefault();
    location.href = "find.html";
  });
}

// Find people page
if (get("people")) {
  for (const skill of skills) get("skill").append(make("option", skill));

  function showPeople() {
    const words = get("search").value.trim().toLowerCase();
    const skill = get("skill").value;
    const freeOnly = get("free-now").checked;

    // Keep only the people who match everything that was chosen
    const found = people.filter(function (person) {
      const projectNames = person.projects.map(function (project) { return project.title; });
      const text = (person.name + " " + projectNames.join(" ")).toLowerCase();
      return text.includes(words)
        && (skill === "" || person.skills.includes(skill))
        && (!freeOnly || person.free === "Free now");
    });

    get("count").textContent = found.length === 1 ? "1 person found" : found.length + " people found";
    get("people").replaceChildren();

    for (const person of found) {
      const item = make("li", "", "person");
      const initials = person.name.split(" ").map(function (part) { return part[0]; }).join("");
      const text = make("div", "", "person-text");
      const link = make("a", "View profile", "button outline");
      link.href = "profile.html?id=" + person.id;
      text.append(make("h3", person.name), make("p", person.year + ". " + person.free + ".", "small"), make("p", person.skills.join(", ")));
      item.append(make("span", initials, "initials"), text, link);
      get("people").append(item);
    }
  }

  get("search").addEventListener("input", showPeople);
  get("skill").addEventListener("change", showPeople);
  get("free-now").addEventListener("change", showPeople);
  showPeople();
}

// Profile page: the address says who to show, such as profile.html?id=2
if (get("person-name")) {
  const id = Number(new URLSearchParams(location.search).get("id"));
  const person = people.find(function (p) { return p.id === id; }) || people[0];

  get("person-name").textContent = person.name;
  get("person-year").textContent = person.year + ". " + person.free + ".";
  get("person-about").textContent = person.about;
  get("person-skills").textContent = person.skills.join(", ");
  get("request-title").textContent = "Ask " + person.name.split(" ")[0] + " to join";
  get("role").value = person.role;

  for (const project of person.projects) {
    const item = make("li");
    item.append(make("h3", project.title), make("p", project.text), make("p", project.role, "small"));
    get("person-projects").append(item);
  }
  const myProjects = load("projects", exampleProjects);
  for (const project of myProjects) {
    get("project").append(make("option", project.title));
  }
  if (myProjects.length === 0) get("project").append(make("option", "a new project"));

  get("request-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const sent = load("sent", []);
    sent.unshift({
      title: "You asked " + person.name + " to join " + get("project").value,
      role: get("role").value, note: get("note").value, status: "Waiting for a reply"
    });
    save("sent", sent);
    location.href = "requests.html";
  });
}

// Requests page
if (get("received")) {
  function makeRequest(request) {
    const item = make("li", "", "row");
    const text = make("div");
    const answer = make("div");
    const colours = { "Waiting for your answer": "label waiting", "Accepted": "label accepted" };
    text.append(make("h3", request.title), make("p", "Role: " + request.role, "small"), make("p", request.note));
    answer.append(make("div", request.status, colours[request.status] || "label"));
    item.append(text, answer);
    return { item: item, answer: answer };
  }

  function showRequests() {
    const received = load("received", exampleReceived);
    const sent = load("sent", []);
    get("received").replaceChildren();
    get("sent").replaceChildren();

    for (const request of received) {
      const parts = makeRequest(request);
      if (request.status === "Waiting for your answer") {
        const accept = make("button", "Accept", "button");
        const decline = make("button", "Decline", "button outline");
        accept.addEventListener("click", function () { setStatus("Accepted"); });
        decline.addEventListener("click", function () { setStatus("Declined"); });
        parts.answer.append(accept, " ", decline);
      }
      function setStatus(status) {
        request.status = status;
        save("received", received);
        showRequests();
      }
      get("received").append(parts.item);
    }

    if (received.length === 0) get("received").append(make("li", "No one has sent you a request yet."));

    for (const request of sent) get("sent").append(makeRequest(request).item);
    if (sent.length === 0) get("sent").append(make("li", "You have not sent any requests yet."));
  }
  showRequests();
}

// My profile page
if (get("my-name")) {
  const me = load("myProfile", exampleProfile);
  get("my-name").textContent = me.name;
  get("my-course").textContent = (me.course ? me.course + ". " : "") + me.free + ".";
  get("my-about").textContent = me.about;
  get("my-skills").textContent = me.skills.join(", ") || "None added yet";

  function showProjects() {
    const projects = load("projects", exampleProjects);
    get("my-projects").replaceChildren();
    if (projects.length === 0) get("my-projects").append(make("li", "You have not added any projects yet."));
    for (const project of projects) {
      const item = make("li");
      item.append(make("h3", project.title), make("p", project.text),
        make("p", project.need ? "Needs: " + project.need : "Finished", "small"));
      get("my-projects").append(item);
    }
  }

  function showForm(yes) {
    get("project-form").hidden = !yes;
    get("add-project").hidden = yes;
  }
  get("add-project").addEventListener("click", function () { showForm(true); });
  get("cancel-project").addEventListener("click", function () { showForm(false); });

  get("project-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const projects = load("projects", exampleProjects);
    projects.unshift({ title: get("title").value, text: get("text").value, need: get("need").value });
    save("projects", projects);
    event.target.reset();
    showForm(false);
    showProjects();
  });
  showProjects();
}

// Edit profile page
if (get("profile-form")) {
  const me = load("myProfile", exampleProfile);
  get("full-name").value = me.name;
  get("course").value = me.course;
  get("about").value = me.about;

  for (const skill of skills) {
    const label = make("label", "", "check");
    const box = make("input");
    box.type = "checkbox";
    box.value = skill;
    box.checked = me.skills.includes(skill);
    label.append(box, " " + skill);
    get("skill-boxes").append(label);
  }
  for (const choice of document.querySelectorAll("input[name=free]")) {
    choice.checked = choice.value === me.free;
  }

  get("profile-form").addEventListener("submit", function (event) {
    event.preventDefault();
    const ticked = document.querySelectorAll("#skill-boxes input:checked");
    save("myProfile", {
      name: get("full-name").value, course: get("course").value, about: get("about").value,
      free: document.querySelector("input[name=free]:checked").value,
      skills: Array.from(ticked).map(function (box) { return box.value; })
    });
    location.href = "my-profile.html";
  });
}
