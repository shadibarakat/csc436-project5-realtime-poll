const socket = io();

// DOM references
const questionEl = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const resultsContainer = document.getElementById("results");
const totalVotesEl = document.getElementById("totalVotes");

let pollState = null;

function renderPoll(poll) {
  pollState = poll;

  questionEl.textContent = poll.question;

  // Render vote buttons
  optionsContainer.innerHTML = "";
  poll.options.forEach(option => {
    const button = document.createElement("button");
    button.className = "vote-btn";
    button.textContent = option.text;
    button.addEventListener("click", () => castVote(option.id));
    optionsContainer.appendChild(button);
  });

  renderResults();
}

function renderResults() {
  if (!pollState) return;

  resultsContainer.innerHTML = "";

  pollState.options.forEach(option => {
    const percent =
      pollState.totalVotes > 0
        ? ((option.votes / pollState.totalVotes) * 100).toFixed(1)
        : 0;

    const row = document.createElement("div");
    row.className = "result-row";

    const label = document.createElement("div");
    label.className = "result-label";
    label.innerHTML = `
      <span>${option.text}</span>
      <span>${option.votes} vote(s) • ${percent}%</span>
    `;

    const barBg = document.createElement("div");
    barBg.className = "result-bar-bg";

    const barFill = document.createElement("div");
    barFill.className = "result-bar-fill";
    barFill.style.width = `${percent}%`;

    barBg.appendChild(barFill);
    row.appendChild(label);
    row.appendChild(barBg);
    resultsContainer.appendChild(row);
  });

  totalVotesEl.textContent = `Total votes: ${pollState.totalVotes}`;
}

function castVote(optionId) {
  socket.emit("vote_cast", optionId);
}

// Receive initial and updated poll state
socket.on("poll_state", poll => {
  if (!pollState) {
    renderPoll(poll);
  } else {
    pollState = poll;
    renderResults();
  }
});
