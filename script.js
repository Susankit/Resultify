//SPI

let spiBtn = document.querySelector("#spi_btn");
let home = document.querySelector("#home");
let courseCount = document.querySelector("#course_count");
let courseDetails = document.querySelector("#course_details");
let done = document.querySelector("#done_btn");
let numberOfCourse = document.querySelector("#no_of_courses");
let courseRows = document.querySelector("#course_rows");
let submit = document.querySelector("#submit_btn");
let result = document.querySelector("#result");
let semesterCredits = document.querySelector("#semester_credits");
let spiValue = document.querySelector("#spi_value");
let resultRows = document.querySelector("#result_rows");

let courseError = document.querySelector("#course_error");
let gradeError = document.querySelector("#grade_error");
let creditError = document.querySelector("#credit_error");

spiBtn.addEventListener("click", function () {
    home.style.display = "none";
    courseCount.style.display = "initial";
});

done.addEventListener("click", function () {
    if (numberOfCourse.value <= 0 || numberOfCourse.value === "") {
        courseError.textContent = "Please enter a valid number of courses.";
        return;
    }

    courseError.textContent = "";

    courseRows.innerHTML = "";

    courseCount.style.display = "none";
    courseDetails.style.display = "initial";
    let number = Number(numberOfCourse.value);

    for (let i = 0; i < number; i++) {
        let tr = document.createElement("tr");

        let td_course_code = document.createElement("td");
        let input_course_code = document.createElement("input");

        let td_grade_obt = document.createElement("td");
        let input_grade_obt = document.createElement("input");

        let td_credits = document.createElement("td");
        let input_credits = document.createElement("input");

        input_course_code.type = "text";
        input_grade_obt.type = "text";
        input_credits.type = "number";

        input_course_code.placeholder = "Course Code";
        input_grade_obt.placeholder = "Grade";
        input_credits.placeholder = "Credits";

        input_course_code.required = true;
        input_grade_obt.required = true;
        input_credits.required = true;

        td_course_code.appendChild(input_course_code);
        td_grade_obt.appendChild(input_grade_obt);
        td_credits.appendChild(input_credits);

        tr.appendChild(td_course_code);
        tr.appendChild(td_grade_obt);
        tr.appendChild(td_credits);

        courseRows.appendChild(tr);

        input_course_code.classList.add("course_code");
        input_grade_obt.classList.add("grade");
        input_credits.classList.add("credits");
    }


})

submit.addEventListener("click", function () {
    let courseCodesArray = Array.from(document.querySelectorAll(".course_code")).map(function (evt) {
        return evt.value;
    });
    let gradesArray = Array.from(document.querySelectorAll(".grade")).map(function (evt) {
        return evt.value.trim().toUpperCase();
    });
    let creditsArray = Array.from(document.querySelectorAll(".credits")).map(function (evt) {
        return Number(evt.value);
    });

    let invalidCredit = creditsArray.some(function(element) {
        return (element <= 0 || element >= 11);
    })

    if (invalidCredit) {
        creditError.textContent = "Please enter valid credits (Credit range : 0-10).";
        return;
    } else {
        creditError.textContent = "";
    }

    let numericalGrade = {
        "AA": 10,
        "AB": 9,
        "BB": 8,
        "BC": 7,
        "CC": 6,
        "CD": 5,
        "DD": 4,
        "F": 0,
    };

    let invalidGrade = gradesArray.some(function (grade) {
        return !(grade in numericalGrade);
    });

    if (invalidGrade) {
        gradeError.textContent = "Please enter valid grades: AA, AB, BB, BC, CC, CD, DD or F.";
        return;
    }

    gradeError.textContent = "";

    let numGradeArray = gradesArray.map(function (dets) {
        return numericalGrade[dets];
    });

    let SPI = spi_calculator(creditsArray, numGradeArray);

    courseDetails.style.display = "none";
    result.style.display = "initial";

    showResult(courseCodesArray, gradesArray, numGradeArray, creditsArray, SPI);

})

function showResult(courseCodesArray, gradesArray, numGradeArray, creditsArray, SPI) {
    resultRows.innerHTML = "";

    for (let i = 0; i < courseCodesArray.length; i++) {
        let tr_result = document.createElement("tr");

        let td_course_code_result = document.createElement("td");
        td_course_code_result.textContent = courseCodesArray[i];

        let td_grade_obt_result = document.createElement("td");
        td_grade_obt_result.textContent = gradesArray[i];

        let td_numGrade_result = document.createElement("td");
        td_numGrade_result.textContent = numGradeArray[i];

        let td_credits_result = document.createElement("td");
        td_credits_result.textContent = creditsArray[i];

        tr_result.appendChild(td_course_code_result);
        tr_result.appendChild(td_grade_obt_result);
        tr_result.appendChild(td_numGrade_result);
        tr_result.appendChild(td_credits_result);

        resultRows.appendChild(tr_result);
    }

    semesterCredits.textContent = total_Credit(creditsArray);
    spiValue.textContent = Number(SPI).toFixed(2);
}

function total_Credit(creditsArray) {
    let totalCredit = 0;
    for (let i = 0; i < creditsArray.length; i++) {
        totalCredit += Number(creditsArray[i]);
    }

    return totalCredit;
}

function spi_calculator(creditsArray, numGradeArray) {
    let num = 0;

    for (let i = 0; i < creditsArray.length; i++) {
        num += (Number(creditsArray[i]) * numGradeArray[i]);
    }

    let spi = num / total_Credit(creditsArray);
    return spi;
}

let back_courseCount = document.querySelector("#course_count_back");
back_courseCount.addEventListener("click", function () {
    home.style.display = "initial";
    courseCount.style.display = "none";
    numberOfCourse.value = "";
    courseError.textContent = "";
})

let back_courseDetail = document.querySelector("#course_details_back");
back_courseDetail.addEventListener("click", function () {
    courseCount.style.display = "initial";
    courseDetails.style.display = "none";
    gradeError.textContent = "";
    creditError.textContent = "";
})

let back_result = document.querySelector("#result_back");
back_result.addEventListener("click", function () {
    result.style.display = "none";
    courseDetails.style.display = "initial";
})


// CPI

let cpiBtn = document.querySelector("#cpi_btn");
let semesterCount = document.querySelector("#semester_count");
let doneCPI = document.querySelector("#cpi_done_btn");
let semesterDetails = document.querySelector("#semester_details");
let cpiSubmitBtn = document.querySelector("#cpi_submit_btn");
let cpiResult = document.querySelector("#cpi_result");
let semester_count_back = document.querySelector("#semester_count_back");
let semester_details_back = document.querySelector("#semester_details_back");
let cpi_result_back = document.querySelector("#cpi_result_back");
let semester_rows = document.querySelector("#semester_rows");
let cpi_result_rows = document.querySelector("#cpi_result_rows");
let cpi_value = document.querySelector("#cpi_value");

let numberOfSemesters = document.querySelector("#no_of_semesters");

let semesterError = document.querySelector("#semester_error");

cpiBtn.addEventListener("click", function () {
    home.style.display = "none";
    semesterCount.style.display = "initial";
})

doneCPI.addEventListener("click", function () {
    if (numberOfSemesters.value <= 0 || numberOfSemesters.value === "") {
        semesterError.textContent = "Please enter a valid number of semesters.";
        return;
    }

    semesterError.textContent = "";

    courseError.textContent = "";

    semester_rows.innerHTML = "";

    semesterCount.style.display = "none";
    semesterDetails.style.display = "initial";

    let number_sem = Number(numberOfSemesters.value);

    for (let i = 0; i < number_sem; i++) {
        let tr = document.createElement("tr");

        let td_sem_number = document.createElement("td");
        td_sem_number.textContent = `Semester ${i + 1}`;

        let td_spi = document.createElement("td");
        let input_spi = document.createElement("input");

        let td_totalCredits = document.createElement("td");
        let input_totalCredits = document.createElement("input");


        input_spi.type = "number";
        input_totalCredits.type = "number";


        input_spi.placeholder = "SPI";
        input_totalCredits.placeholder = "Total Credits";


        input_spi.required = true;
        input_totalCredits.required = true;


        td_spi.appendChild(input_spi);
        td_totalCredits.appendChild(input_totalCredits);


        tr.appendChild(td_sem_number);
        tr.appendChild(td_spi);
        tr.appendChild(td_totalCredits);

        semester_rows.appendChild(tr);


        input_spi.classList.add("spi");
        input_totalCredits.classList.add("total_credits");
    }
})

cpiSubmitBtn.addEventListener("click", function () {



    semesterDetails.style.display = "none";
    cpiResult.style.display = "initial";

    let SPIArray = Array.from(document.querySelectorAll(".spi")).map(function (evt) {
        return Number(evt.value);
    });
    let totalCreditsArray = Array.from(document.querySelectorAll(".total_credits")).map(function (evt) {
        return Number(evt.value);
    });

    showResultCPI(SPIArray, totalCreditsArray);

})

function calculateTotalCredits(totalCreditsArray) {
    let sum = 0;
    for (let i = 0; i < totalCreditsArray.length; i++) {
        sum += totalCreditsArray[i];
    }
    return sum;
}

function CPI_calculator(totalCreditsArray, SPIArray) {
    let numerator = 0;
    for (let i = 0; i < totalCreditsArray.length; i++) {
        numerator += (SPIArray[i] * totalCreditsArray[i]);
    }
    return numerator / calculateTotalCredits(totalCreditsArray);
}

function showResultCPI(SPIArray, totalCreditsArray) {
    cpi_result_rows.innerHTML = "";

    for (let i = 0; i < totalCreditsArray.length; i++) {
        let tr_result = document.createElement("tr");

        let td_sem_number = document.createElement("td");
        td_sem_number.textContent = `Semester ${i + 1}`;

        let td_spi_result = document.createElement("td");
        td_spi_result.textContent = SPIArray[i];

        let td_totalCredits_result = document.createElement("td");
        td_totalCredits_result.textContent = totalCreditsArray[i];

        tr_result.appendChild(td_sem_number);
        tr_result.appendChild(td_spi_result);
        tr_result.appendChild(td_totalCredits_result);

        cpi_result_rows.appendChild(tr_result);
    }

    cpi_value.textContent = Number(CPI_calculator(totalCreditsArray, SPIArray)).toFixed(2);
}

semester_count_back.addEventListener("click", function () {
    home.style.display = "initial";
    semesterCount.style.display = "none";
    numberOfSemesters.value = "";
    semesterError.textContent = "";
})

semester_details_back.addEventListener("click", function () {
    semesterCount.style.display = "initial";
    semesterDetails.style.display = "none";
})

cpi_result_back.addEventListener("click", function () {
    semesterDetails.style.display = "initial";
    cpiResult.style.display = "none";
})