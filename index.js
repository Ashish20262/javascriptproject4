const quiz = [
    {
        q: "what is html",
        o: ["createvui", "created db", "Structure", "created logical"],
        a: 2,
    },
    {
        q: "what is css",
        o: ["Design", "created db", "createdstucture", "created logical"],
        a: 0,
    },
    {
        q: "what is js",
        o: ["HTML", "CSS", "SQL", "Logic"],
        a: 3,
    },
    {
        q: "what is react",
        o: ["DB", "API", "Library", "OS"],
        a: 2,
    },
    {
        q: "what is nodejs",
        o: ["Browser", "Framework", "Runtime", "CSS"],
        a: 2,
    },
        {
        q: "what is bootstrap",
        o: ["Language", "Framework", "Database", "Server"],
        a: 1,
    },
    {
        q: "what is git",
        o: ["Editor", "Version Control", "Browser", "Compiler"],
        a: 1,
    },
    {
        q: "what is API",
        o: ["Design", "Interface", "Language", "Database"],
        a: 1,
    },
    {
        q: "what is database",
        o: ["UI", "Storage", "Logic", "Server"],
        a: 1,
    },
    {
        q: "what is SQL",
        o: ["Programming language", "Query language", "OS", "Browser"],
        a: 1,
    },
]

let index = 0;
let question = document.querySelector('#question')
let option = document.getElementsByName('option')
let prev = document.getElementById('prev')
let next = document.getElementById('next')
let submit = document.getElementById('submit')
let answers = new Array(quiz.length).fill(null)

option.forEach((opt) => {
    opt.addEventListener('change', function () {
        answers[index] = Number(this.value)
    })
})

function showquestion() {
    question.innerHTML = quiz[index].q
    //   const quiz = quiz[index].o[0]
    document.getElementById('option1').innerHTML = quiz[index].o[0]
    document.getElementById('option2').innerHTML = quiz[index].o[1]
    document.getElementById('option3').innerHTML = quiz[index].o[2]
    document.getElementById('option4').innerHTML = quiz[index].o[3]
    option.forEach((opt) => {
        opt.checked = Number(opt.value) === answers[index]
    })
    
    prev.disabled = index == 0

    if (index == quiz.length - 1) {
        next.style.display = "none"
        submit.style.display = "block"

    }
    else {
        submit.style.display = "none"
        next.style.display = "block"

    }
    next.disabled = index == quiz.length - 1

}


function nextquestion() {
    index++;
    console.log(answers) 

    showquestion()
}

function prevquestion() {
    index--;

    showquestion()
}
function output() {
    let score = 0
    quiz.forEach((q, index) => {
        if (q.a === answers[index]) {
            score++
        }
    })

    let per = (score / quiz.length) * 100
    let message = "";


    if (per < 60) {
        // document.body.innerHTML = "Needs Improvement"
        message = "Needs Improvement ";
    }
    else if (per >= 60 && per < 70) {
        // document.body.innerHTML = "Good "
        message = "Good ";
    }
    else if (per >= 70 && per < 80) {
        // document.body.innerHTML = "Very Good "
        message = "Very Good ";
    }
    else {
        // document.body.innerHTML = "Excellent "
        message = "Excellent ";
    }

    let result = `<div class="col-lg-6 mx-auto mt-5 p-4 shadow text-center">
    <h1 class="text-danger"> ${score} / ${quiz.length} </h1>
<h2 class="text-info">${per.toFixed(0)}%</h2> 
<h2>${message}</h2>
</div>`
    document.body.innerHTML = result
}

let fulltime = 600;
let timer = null;

function startTimer() {
    clearInterval(timer);
    fulltime = 600;

    timer = setInterval(() => {
        document.getElementById('timer').innerHTML = Math.floor(fulltime / 60 ) + " : " + (fulltime %  60);

        if (fulltime == 0) {
            clearInterval(timer);
            output();
        }
        fulltime--;
        
    }, 1000)
}
startTimer()

showquestion()