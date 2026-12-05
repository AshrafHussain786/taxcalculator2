/* Behaviour of the "age-calculator" tool (moved out of the HTML page). */
    const calculateBtn = document.getElementById("calculateBtn");
    const resultTable = document.getElementById("resultTable");

    calculateBtn.addEventListener("click", calculateDuration);

    function calculateDuration() {
      const startDateInput = document.getElementById("startDate");
      const endDateInput = document.getElementById("endDate");

      const startDate = new Date(startDateInput.value);
      const endDate = new Date(endDateInput.value);

      if (startDate > endDate) {
        showErrorMessage("Start date cannot be later than end date.");
        return;
      }

      const diffInMilliseconds = endDate - startDate;
      const diffInSeconds = diffInMilliseconds / 1000;
      const diffInMinutes = diffInSeconds / 60;
      const diffInHours = diffInMinutes / 60;
      const diffInDays = diffInHours / 24;
      const diffInDaysIncludingLast = diffInDays + 1;

      const years = Math.floor(diffInDays / 365);
      const months = Math.floor((diffInDays % 365) / 30);
      const days = Math.floor(diffInDays % 30);

      const hours = Math.floor(diffInHours % 24);
      const minutes = Math.floor(diffInMinutes % 60);
      const seconds = Math.floor(diffInSeconds % 60);

      displayResult([
        ["Start Date", startDate.toDateString()],
        ["End Date", endDate.toDateString()],
        ["Duration", `${years} years, ${months} months, ${days} days`],
        ["Duration (days)", diffInDays.toFixed(2)],
        ["Including End Date", diffInDaysIncludingLast.toFixed(2)],
        ["Total Hours", `${Math.floor(diffInHours)} hours`],
        ["Total Minutes", `${Math.floor(diffInMinutes)} minutes`],
        ["Total Seconds", `${Math.floor(diffInSeconds)} seconds`]
      ]);
    }

    function showErrorMessage(message) {
      resultTable.innerHTML = `
        <tr>
          <td colspan="2" style="color: red;">${message}</td>
        </tr>
      `;
    }

    function displayResult(data) {
      resultTable.innerHTML = "";
      for (const item of data) {
        resultTable.innerHTML += `
          <tr>
            <td>${item[0]}</td>
            <td>${item[1]}</td>
          </tr>
        `;
      }
    }
  
