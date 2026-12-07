const form = document.getElementById("locker-form");
const feedback = document.getElementById("feedback");

const today = new Date().toISOString().split("T")[0];
document.getElementById("startDate").min = today;

function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

function showError(message) {
    feedback.innerHTML = '<div class="msg error" role="alert">' +
        escapeHTML(message) + "</div>";
    feedback.scrollIntoView({ behavior: "smooth" });
}

form.addEventListener("submit", function (event) {
    event.preventDefault();
    feedback.innerHTML = "";

    const name = form.name.value.trim();
    const studentNo = form.studentNo.value.trim();
    const area = form.area.value;
    const size = form.size.value;
    const startDate = form.startDate.value;
    const months = Number(form.months.value);
    const notes = form.notes.value.trim();

    if (!name || !studentNo || !area || !startDate) {
        showError("Fill in every required field before sending your request.");
        return;
    }

    if (!/^\d{4}-\d{7}$/.test(studentNo)) {
        showError("Student number must look like 2025-1234567.");
        return;
    }

    if (startDate < today) {
        showError("Start date cannot be in the past. Pick today or a later date.");
        return;
    }

    if (months < 1 || months > 4) {
        showError("Choose a rental term from 1 to 4 months.");
        return;
    }

    const ok = confirm("Submit your locker request?\n\n" +
        "Name: " + name + "\n" +
        "Student number: " + studentNo + "\n" +
        "Floor: " + area + "\n" +
        "Size: " + size + "\n" +
        "Months: " + months);

    if (!ok) {
        return;
    }

    const start = new Date(startDate + "T00:00:00");
    const end = new Date(start);
    end.setMonth(end.getMonth() + months);
    const options = { year: "numeric", month: "long", day: "numeric" };

    let html = '<div class="msg success">' +
        "<h3>Locker requested</h3>" +
        "<p>Thank you, " + escapeHTML(name) + ". Your request is received.</p>" +
        "<ul>" +
        "<li>Student number: " + escapeHTML(studentNo) + "</li>" +
        "<li>Floor: " + escapeHTML(area) + "</li>" +
        "<li>Size: " + escapeHTML(size) + "</li>" +
        "<li>Rental: " + start.toLocaleDateString("en-PH", options) + " to " +
        end.toLocaleDateString("en-PH", options) +
        " (" + months + (months === 1 ? " month" : " months") + ")</li>";

    if (notes) {
        html += "<li>Notes: " + escapeHTML(notes) + "</li>";
    }

    html += "</ul></div>";
    feedback.innerHTML = html;
    feedback.scrollIntoView({ behavior: "smooth" });

    form.reset();
});
