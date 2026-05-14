function calcula() {

    const dob = document.querySelector("#dob").value;
    const at = document.querySelector("#at").value;
    const result = document.querySelector("#result");

    if (dob === "" || at === "") {
        alert("Please select both dates");
        return;
    }

    const DOB = new Date(dob);
    const AGEAT = new Date(at);

    let years = AGEAT.getFullYear() - DOB.getFullYear();
    let months = AGEAT.getMonth() - DOB.getMonth();
    let days = AGEAT.getDate() - DOB.getDate();

    if (days < 0) {
        months--;
        days += 30;
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerHTML = `
        🎉 Age: <b>${years}</b> Years, 
        <b>${months}</b> Months, 
        <b>${days}</b> Days
    `;
}