/* ======================================
 SMART STUDY PLANNER AI
 COMPLETE WORKING JAVASCRIPT
====================================== */


// ===============================
// Typing Animation
// ===============================

const typingElement = document.getElementById("typing");

const words = [
    "AI Study Coach",
    "Smart Learning Partner",
    "Exam Success Planner"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;


function typeAnimation(){

    if(!typingElement) return;


    let currentWord = words[wordIndex];


    if(!deleting){

        typingElement.textContent =
        currentWord.substring(0,charIndex++);


        if(charIndex > currentWord.length){

            deleting=true;

            setTimeout(typeAnimation,1000);

            return;
        }

    }

    else{


        typingElement.textContent =
        currentWord.substring(0,charIndex--);


        if(charIndex===0){

            deleting=false;

            wordIndex++;


            if(wordIndex>=words.length){

                wordIndex=0;

            }

        }

    }


    setTimeout(typeAnimation,100);

}


typeAnimation();






// ===============================
// Scroll To Planner
// ===============================


function goPlanner(){

    document
    .getElementById("planner")
    .scrollIntoView({

        behavior:"smooth"

    });

}







// ===============================
// Dark Mode
// ===============================


const themeBtn =
document.getElementById("themeBtn");


if(themeBtn){


themeBtn.onclick=function(){


document.body.classList.toggle(
"dark-mode"
);


themeBtn.innerHTML =

document.body.classList.contains("dark-mode")

?

"☀️"

:

"🌙";


};


}









// ===============================
// Global Variables
// ===============================


let totalTopics=0;

let completedTopics=0;

let remainingTopics=0;

let weeklyStatus=[];









// ===============================
// Generate Study Plan
// ===============================


function generatePlan(){


let topicsInput =
document.getElementById("topics").value;



let topics =
topicsInput
.split(",")
.map(topic=>topic.trim())
.filter(topic=>topic!="");



let days =
Number(
document.getElementById("targetDays").value
);



let hours =
Number(
document.getElementById("hours").value
);



let weakTopics =
document.getElementById("weak").value
.toLowerCase();





if(
topics.length===0 ||
days<=0 ||
hours<=0
){

alert(
"Please fill all details"
);

return;

}






// Topic Counter


totalTopics=topics.length;

completedTopics=0;

remainingTopics=totalTopics;


updateDashboard();





let studyPlan=[];



if(days<=14){

    studyPlan =
    createTwoWeekPlan(
        topics,
        hours,
        weakTopics
    );

}

else if(days<=60){


    studyPlan =
    createTwoMonthPlan(
        topics,
        hours
    );


}

else{


    studyPlan =
    createThreeMonthPlan(
        topics,
        hours
    );


}






showPlan(studyPlan);


createWeeklyProgress(days);


showMotivation(days);


}









// ===============================
// 2 Week Plan
// ===============================


function createTwoWeekPlan(topics,hours,weak){


let plan=[];



for(let i=0;i<14;i++){


let topic =
topics[i % topics.length];


let priority =
weak.includes(topic.toLowerCase())

?

"HIGH 🔥"

:

"MEDIUM";



plan.push({

title:"Day "+(i+1),

topic:topic,

hours:

priority==="HIGH 🔥"

?

hours+1

:

hours,


priority:priority,


task:

priority==="HIGH 🔥"

?

"Extra practice + revision"

:

"Learn concepts + notes"

});


}


return plan;


}









// ===============================
// 2 Month Plan
// ===============================


function createTwoMonthPlan(topics,hours){


let weeks=[

"Week 1 - Basic Concepts",

"Week 2 - Difficult Topics",

"Week 3 - Complete Syllabus",

"Week 4 - Practice",

"Week 5 - Weak Area",

"Week 6 - Previous Papers",

"Week 7 - Mock Tests",

"Week 8 - Final Revision"

];



return weeks.map((week,index)=>{


return {


title:week,


topic:
topics[index % topics.length],


hours:hours,


priority:

index<3

?

"HIGH 🔥"

:

"MEDIUM",


task:

index<5

?

"Study + Practice"

:

"Exam Preparation"


};


});


}









// ===============================
// 3 Month Plan
// ===============================


function createThreeMonthPlan(topics,hours){


let months=[

"Month 1 - Learning",

"Month 2 - Practice",

"Month 3 - Revision"

];



return months.map((month,index)=>{


return {


title:month,


topic:
topics[index % topics.length],


hours:hours,


priority:"HIGH 🔥",


task:

index===0

?

"Complete Concepts"

:

index===1

?

"Solve Problems"

:

"Mock Tests + Revision"


};


});


}









// ===============================
// Display Plan
// ===============================


function showPlan(plan){


let result =
document.getElementById("resultBox");



result.innerHTML="";



plan.forEach(item=>{


result.innerHTML += `


<div class="plan-card">


<h3>${item.title}</h3>


<h4>
📚 ${item.topic}
</h4>


<p>
⏰ ${item.hours} Hours
</p>


<p>
🔥 Priority:
${item.priority}
</p>


<p>
📝 ${item.task}
</p>


<button onclick="completeTopic()">

Complete ✓

</button>


</div>


`;



});


}









// ===============================
// Dashboard
// ===============================


function updateDashboard(){



document.getElementById("totalTopics")
.innerHTML =
totalTopics;



document.getElementById("completedTopics")
.innerHTML =
completedTopics;



document.getElementById("remainingTopics")
.innerHTML =
remainingTopics;



}









// ===============================
// Complete Topic
// ===============================


function completeTopic(){


if(completedTopics < totalTopics){


completedTopics++;


remainingTopics--;

}


updateDashboard();


}









// ===============================
// Weekly Progress
// ===============================


function createWeeklyProgress(days){


let container =
document.getElementById("weeklyProgress");



container.innerHTML="";



let totalWeeks =
Math.ceil(days/7);



weeklyStatus =
new Array(totalWeeks)
.fill(false);





for(let i=0;i<totalWeeks;i++){


container.innerHTML += `


<div class="week-card">


<h3>
Week ${i+1}
</h3>


<div class="week-bar">


<div id="progress${i}">

</div>


</div>


<p id="weekText${i}">
0% Completed
</p>



<button onclick="completeWeek(${i})">

Complete Week

</button>


</div>


`;


}



}









// ===============================
// Complete Week
// ===============================


function completeWeek(index){


if(weeklyStatus[index])
return;



weeklyStatus[index]=true;



let bar =
document.getElementById(
"progress"+index
);



let text =
document.getElementById(
"weekText"+index
);



bar.style.width="100%";


text.innerHTML =
"100% Completed";



completeTopic();


}









// ===============================
// AI Motivation
// ===============================


function showMotivation(days){


let message =
document.getElementById("message");


if(days<=14){


message.innerHTML =
"⚡ Short preparation mode. Focus on important topics.";


}

else if(days<=60){


message.innerHTML =
"🚀 Balanced preparation. Learn, practice and revise.";


}

else{


message.innerHTML =
"🎯 Long preparation mode. Build strong concepts.";


}



}









// ===============================
// Focus Timer
// ===============================


let timerSeconds = 1500;

let timerInterval;



function startTimer(){



clearInterval(timerInterval);



timerInterval=setInterval(()=>{


let min =
Math.floor(timerSeconds/60);


let sec =
timerSeconds%60;



document.getElementById("timer")
.innerHTML =

`${min}:${sec<10?"0":""}${sec}`;



timerSeconds--;



if(timerSeconds<0){


clearInterval(timerInterval);


alert(
"Focus session completed 🎉"
);


timerSeconds=1500;


}


},1000);


}