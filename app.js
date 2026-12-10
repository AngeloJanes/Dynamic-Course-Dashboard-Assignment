const message = document.querySelector("#message");
const summary = document.querySelector("#summary");
const list = document.querySelector("#event-list");

const allButton = document.querySelector("#all-button");
const openButton = document.querySelector("#open-button");

const events = [
  { title: "Career Fair", attendance: 45, status: "Open", room: "Gym" },
  { title: "Art Show", attendance: 22, status: "Closed", room: "205" },
  { title: "Coding Club", attendance: 12, status: "Open" },
  { title: "Welding", attendance: 15, status: "Open", room: "110" },
  { title: "Math Workshop", attendance: 20, status: "Closed", room: "203" },
  { title: "Electronics", attendance: 16, status: "Open", room: "112" },
  { title: "Science Fair", attendance: 30, status: "Open", room: "Gym" }
];

// Functions

function renderEvents(records) {
  list.textContent = "";

  message.textContent = "";
    if (records.length === 0) {
        message.textContent = "No Events to Display.";
        summary.textContent = "0 events - 0 attendees";
        return;
    }

    const validEvents = records.filter(isValid);
        if (validEvents.length !== records.length) {
            message.textContent = "Some Invalid Events Were Skipped.";
    }

        for (let i = 0; i < records.length; i++) {
    const event = records[i];
    const item = document.createElement("li");
        item.className = "event"; 
        item.setAttribute("data-status", event.status);
            let room = event.room;
    if (!room) {
      room = "Not assigned";
    }
    item.textContent = event.title + " - "
      + event.attendance
      + " attending - Room: " + room;

    const total = validEvents.reduce(addAttendance, 0);
    summary.textContent = validEvents.length + " events - " + total + " attendees";

    list.appendChild(item);
    }
}

function showAllEvents() {
    renderEvents(events);
}

function showOpenEvents() {
    const openEvents = events.filter (isOpen);
    renderEvents(openEvents);
}

function isOpen(event) {
    return event.status === "Open";
}

function addAttendance(total, event) {
    return total + event.attendance;
}

function isValid(event) {
    return event &&
    typeof event.title === "string" &&
    typeof event.attendance === "number" &&
    event.attendance >= 0 &&
    (event.status === "Open" || event.status === "Closed");
}

// Main

allButton.addEventListener("click", showAllEvents);

openButton.addEventListener("click", showOpenEvents);

renderEvents(openEvents);

// Change the text
//message.textContent = "Events Are Loading!";