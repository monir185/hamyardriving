import { getTeacherExam } from "../../api/examApi";

export async function DownloadExam(examId) {
  try {
    const res = await getTeacherExam(examId);

    const exam = res.data;

    const questions = exam.questions.map((q) => ({
      q: q.question_text,
      o: [
        q.option1,
        q.option2,
        q.option3,
        q.option4,
      ],
      a: q.correct_answer - 1,
    }));
  
    const html = `
<!DOCTYPE html>
<html lang="fa" dir="rtl">

<head>

<meta charset="UTF-8">

<meta name="viewport"
content="width=device-width,initial-scale=1.0">

<title>${exam.title}</title>

<style>

*{
margin:0;
padding:0;
box-sizing:border-box;
font-family:tahoma;
}

body{

background:
linear-gradient(
135deg,
#667eea,
#764ba2);

min-height:100vh;

overflow-x:hidden;

text-align:center;

}

/* -------------------- */

#startPage{

display:flex;

justify-content:center;

align-items:center;

height:100vh;

}

/* -------------------- */

.glass{

width:360px;

padding:35px;

border-radius:25px;

background:
rgba(255,255,255,.15);

backdrop-filter:blur(20px);

color:white;

box-shadow:
0 20px 40px rgba(0,0,0,.2);

}

/* -------------------- */

.glass h1{

margin-bottom:20px;

}

/* -------------------- */

.glass p{

margin-bottom:20px;

}

/* -------------------- */

input{

width:100%;

padding:15px;

border:none;

outline:none;

border-radius:15px;

margin-bottom:20px;

font-size:15px;

}

/* -------------------- */

button{

padding:15px 35px;

border:none;

border-radius:15px;

cursor:pointer;

font-size:16px;

background:

linear-gradient(
135deg,
#8b5cf6,
#4f46e5);

color:white;

transition:.3s;

}

button:hover{

transform:translateY(-3px);

}

/* -------------------- */

#gamePage{

display:none;

padding:40px;

min-height:100vh;

}

/* -------------------- */

.question-box{

width:850px;

margin:auto;

padding:40px;

border-radius:25px;

background:

rgba(255,255,255,.15);

backdrop-filter:blur(20px);

color:white;

}

/* -------------------- */

.option{

padding:18px;

margin-top:15px;

border-radius:18px;

cursor:pointer;

background:

rgba(255,255,255,.15);

transition:.3s;

border:

1px solid rgba(255,255,255,.2);

}

.option:hover{

background:

rgba(255,255,255,.3);

}

/* -------------------- */

.correct{

background:#22c55e!important;

}

/* -------------------- */

.wrong{

background:#ef4444!important;

}

/* -------------------- */

.score{

margin-top:20px;

font-size:20px;

font-weight:bold;

color:white;

}
/* -------------------- */

#resultPage{

display:none;

min-height:100vh;

padding:40px;

color:white;

}

/* -------------------- */

.result-box{

max-width:900px;

margin:auto;

padding:40px;

border-radius:25px;

background:
rgba(255,255,255,.15);

backdrop-filter:blur(20px);

}

/* -------------------- */

.result-item{

padding:12px;

margin-top:10px;

border-radius:12px;

background:
rgba(255,255,255,.1);

}

/* -------------------- */

.star{

position:fixed;

font-size:25px;

animation:fall linear forwards;

pointer-events:none;

}

@keyframes fall{

0%{

top:-50px;

opacity:1;

transform:
rotate(0deg);

}

100%{

top:110vh;

opacity:0;

transform:
rotate(360deg);

}

}

</style>

</head>

<body>

<div id="startPage">

<div class="glass">

<h1>${exam.title}</h1>

<p>تعداد سوالات :${questions.length}</p>

<input

id="username"

placeholder="نام و نام خانوادگی"

/>

<button

onclick="startGame()">

شروع آزمون

</button>

</div>

</div>

<div id="gamePage">

<h2 id="welcome"></h2>

<div class="question-box">

<h3 id="question"></h3>

<div id="options"></div>

<br>

<button

id="nextBtn"

disabled

onclick="nextQuestion()">

سوال بعدی

</button>

</div>

<p class="score">

امتیاز :

<span id="score">

0

</span>

</p>

</div>

<div id="resultPage">

<div class="result-box">

<h2>

پایان آزمون 🎉

</h2>

<br>

<h3 id="finalScore"></h3>

<br>

<div id="details"></div>

<br>

<button

onclick="restart()">

شروع دوباره

</button>

</div>

</div>

<audio

id="correctSound"

src="https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg">

</audio>

<audio

id="wrongSound"

src="https://actions.google.com/sounds/v1/alarms/beep_short.ogg">

</audio>

<script>

const questions =${JSON.stringify(questions,null,2)};

let current=0;

let score=0;

let answers=[];

let userName="";

function byId(id){

return document.getElementById(id);

}
function startGame(){

    userName =
        byId("username").value.trim();

    if(userName===""){

        alert("نام خود را وارد کنید");

        return;

    }

    byId("startPage").style.display="none";

    byId("gamePage").style.display="block";

    byId("welcome").innerHTML=

        "موفق باشی "

        + userName +

        " 🌟";

    loadQuestion();

}


// =========================

function loadQuestion(){

    const q = questions[current];

    byId("question").innerHTML=

        (current+1)

        +" - "+

        q.q;

    let html="";

   q.o.forEach((option, index) => {
    html += '<div class="option" onclick="checkAnswer(' + index + ',this)">' + option + '</div>';
});

    byId("options").innerHTML=html;

    byId("nextBtn").disabled=true;

}


// =========================

function createStars(){

    for(

        let i=0;

        i<15;

        i++

    ){

        const star=

            document.createElement(

                "div"

            );

        star.className="star";

        star.innerHTML="⭐";

        star.style.left=

            Math.random()*100+

            "vw";

        star.style.animationDuration=

            Math.random()*2+1+

            "s";

        document.body.appendChild(

            star

        );

        setTimeout(

            ()=>{

                star.remove();

            },

            2000

        );

    }

}
// =====================================
// بررسی پاسخ
// =====================================

function checkAnswer(index, element){

    const q = questions[current];

    const options =
        document.querySelectorAll(".option");

    options.forEach(opt=>{

        opt.onclick=null;

    });

    byId("nextBtn").disabled=false;

    if(index===q.a){

        element.classList.add("correct");

        byId("correctSound").play();

        score += 10;

        createStars();

        answers.push({

            question:q.q,

            result:"✅ درست",

            correct:q.o[q.a]

        });

    }

    else{

        element.classList.add("wrong");

        options[q.a]
            .classList
            .add("correct");

        byId("wrongSound").play();

        answers.push({

            question:q.q,

            result:"❌ نادرست",

            correct:q.o[q.a]

        });

    }

    byId("score").innerHTML=score;

}



// =====================================
// سوال بعدی
// =====================================

function nextQuestion(){

    current++;

    if(current<questions.length){

        loadQuestion();

    }

    else{

        endGame();

    }

}
// =====================================
// پایان آزمون
// =====================================

function endGame(){

    byId("gamePage").style.display="none";

    byId("resultPage").style.display="block";

    byId("finalScore").innerHTML=

        userName+

        " عزیز<br><br>"

        +"امتیاز شما : "

        +score+

        " از "

        +(questions.length*10);

    let html="";

   answers.forEach((item, index) => {

    html +=
        '<div class="result-item">' +
        '<b>' + (index + 1) + ' - ' + item.question + '</b>' +
        '<br><br>' +
        item.result +
        '<br>' +
        'پاسخ صحیح : ' + item.correct +
        '</div>';

});

    byId("details").innerHTML=html;

}



// =====================================
// شروع دوباره
// =====================================

function restart(){

    location.reload();

}
</script>
</body>
</html>`;



// =====================================
// ساخت فایل دانلود
// =====================================

const blob = new Blob(

    [html],

    {

        type:"text/html"

    }

);

const url =

    URL.createObjectURL(blob);

const a =

    document.createElement("a");

a.href=url;

a.download=

    exam.title

    +".html";

document.body.appendChild(a);

a.click();

a.remove();

URL.revokeObjectURL(url);

} catch (error) {
    console.error(error);
}
}