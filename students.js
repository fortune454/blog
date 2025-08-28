const students = [
    {
        name: 'Nicholas',
        English: 50,
        maths: 70,
        history: 65,
        Govt:90,
    },

    {
        name: 'Abraham',
        English: 50,
        maths: 80,
        history: 45,
        Govt:70,
    },

    {
        name: 'Deborah',
        English: 67,
        maths: 80,
        history: 95,
        Govt:30,
    },

    {
        name: 'John',
        English: 49,
        maths:67,
        history: 85,
        Govt:90,
    },

    {
        name: 'Peter',
        English: 70,
        maths: 70,
        history: 60,
        Govt:80,
    }
]

const selectedstudents = document.getElementById('student')
const selectedsubjects = document.getElementById('subject')
const button = document.getElementById('checkresults')
const output = document.getElementById('output')


function checkresults () {
    const student = selectedstudents.value;
    const subject = selectedsubjects.value;


    if(!student || !subject) {
        output.textcontent = 'please select both students and subjects';
        return;
    }

    const students = students.find(student => student.name === student);

    if (!student) {
        output.textcontent = 'student not found';
        return;
    }


    const score = students[subject];
    console.log(score);
    const passed = score >= 50;
    console.log(passed);
    output.textcontent = `${student} scored ${score} in ${subject}. ${passed ? "passed ✔" :   "failed ❌"}`


} 

button.addEventListener('click', checkresults);

// const studentName = students.find(student => student.name === student);
   

// if(!student) {
//     output.textcontent('student not found');
//     return;  
// }
