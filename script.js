document.getElementById("caseForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let investigator = document.getElementById("investigatorName").value;
    let caseName = document.getElementById("caseName").value;
    let crimeType = document.getElementById("crimeType").value;
    let suspectName = document.getElementById("suspectName").value;
    let evidence = document.getElementById("evidenceType").value;
    let priority = document.querySelector('input[name="priority"]:checked');

    if (investigator === "" || caseName === "" || suspectName === "") {
        alert("Please fill in all required details!");
        return;
    }

    if (priority === null) {
        alert("Please select a case priority!");
        return;
    }

    alert(
        "CASE SUBMITTED SUCCESSFULLY!\n\n" +
        "Investigator: " + investigator + "\n" +
        "Case Name: " + caseName + "\n" +
        "Crime Type: " + crimeType + "\n" +
        "Suspect: " + suspectName + "\n" +
        "Evidence: " + evidence + "\n" +
        "Priority: " + priority.value
    );

});