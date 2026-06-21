// Run this function only when the Analyze button is clicked
document.getElementById("analyzeBtn").addEventListener("click", function () {

    // Arrays to store the 5 names and 5 marks we collect below
    let names = [];
    let marks = [];

    // Loop through students 1 to 5 to read their input values
    for (let i = 1; i <= 5; i++) {

        // Get the name input value for this student
        let nameValue = document.getElementById("name" + i).value;

        // Get the mark input value and convert it from text to a number
        let markValue = Number(document.getElementById("mark" + i).value);

        // Store the collected name and mark into our arrays
        names.push(nameValue);
        marks.push(markValue);
    }

    // Add up all the marks to prepare for the average calculation
    let total = marks.reduce((sum, mark) => sum + mark, 0);

    // Calculate the average by dividing total marks by number of students
    let average = total / marks.length;

    // Find the highest mark among all 5 marks
    let highest = Math.max(...marks);

    // Find the lowest mark among all 5 marks
    let lowest = Math.min(...marks);

    // Find the name of the student who scored the highest mark
    let topStudent = names[marks.indexOf(highest)];

    // Find the name of the student who scored the lowest mark
    let bottomStudent = names[marks.indexOf(lowest)];

    // Build the HTML content to display inside the result box
    let resultHTML = `
        <p><strong>Average Mark:</strong> ${average.toFixed(2)}</p>
        <p><strong>Highest Mark:</strong> ${highest} (${topStudent})</p>
        <p><strong>Lowest Mark:</strong> ${lowest} (${bottomStudent})</p>
    `;

    // Insert the result content into the result div on the page
    document.getElementById("result").innerHTML = resultHTML;
});