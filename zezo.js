// ==============================
// بيانات الأسئلة
// ==============================

let questions = [
    {
        question: "1. ما هو الكوكب الأقرب إلى الشمس؟",
        answer: ["عطارد", "الزهرة", "المريخ", "الأرض"],
        correct: "عطارد",
        explanation: "عطارد هو أقرب كوكب إلى الشمس، وهو أول كواكب المجموعة الشمسية."
    },
    {
        question: "2. ما هو الجزء من النبات الذي يمتص الماء من التربة؟",
        answer: ["الورقة", "الجذر", "الزهرة", "الثمرة"],
        correct: "الجذر",
        explanation: "الجذر هو الجزء المسؤول عن امتصاص الماء والأملاح المعدنية من التربة."
    },
    {
        question: "3. كم عدد فصول السنة؟",
        answer: ["فصلان", "3 فصول", "4 فصول", "5 فصول"],
        correct: "4 فصول",
        explanation: "تنقسم السنة إلى أربعة فصول، وهي الربيع والصيف والخريف والشتاء."
    },
    {
        question: "4. في أي حالة يكون الماء عندما يتجمد؟",
        answer: ["الغازية", "السائلة", "الصلبة", "البخارية"],
        correct: "الصلبة",
        explanation: "عندما يتجمد الماء تنخفض درجة حرارته ويتحول من الحالة السائلة إلى الحالة الصلبة، مكونًا الثلج."
    },
    {
        question: "5. أي عضو في جسم الإنسان يضخ الدم؟",
        answer: ["المعدة", "القلب", "الرئة", "الكبد"],
        correct: "القلب",
        explanation: "القلب عضلة تعمل كمضخة، حيث يضخ الدم إلى الرئتين وباقي أجزاء الجسم."
    },
    {
        question: "6. ما هو الحيوان المعروف بسفينة الصحراء؟",
        answer: ["الحصان", "الجمل", "البقرة", "الأرنب"],
        correct: "الجمل",
        explanation: "يُلقب الجمل بسفينة الصحراء لقدرته على تحمل ظروف الصحراء والسير لمسافات طويلة."
    },
    {
        question: "7. ما هو الغاز الذي يحتاجه الإنسان ليتنفس؟",
        answer: ["الأكسجين", "ثاني أكسيد الكربون", "النيتروجين", "الهيليوم"],
        correct: "الأكسجين",
        explanation: "يحتاج جسم الإنسان إلى الأكسجين لإنتاج الطاقة داخل الخلايا، ويحصل عليه عن طريق عملية التنفس."
    },
    {
        question: "8. كم عدد أرجل الحشرة عادةً؟",
        answer: ["4 أرجل", "6 أرجل", "8 أرجل", "10 أرجل"],
        correct: "6 أرجل",
        explanation: "تتميز الحشرات بامتلاكها ست أرجل، وتتصل جميعها بمنطقة الصدر."
    },
    {
        question: "9. أي عضو يستخدمه الإنسان لحاسة البصر؟",
        answer: ["الأذن", "الأنف", "العين", "اللسان"],
        correct: "العين",
        explanation: "العين هي العضو المسؤول عن حاسة البصر، حيث تستقبل الضوء وتنقل الإشارات إلى المخ لتكوين الصور."
    },
    {
        question: "10. من أين نحصل على الضوء والحرارة بشكل رئيسي على الأرض؟",
        answer: ["القمر", "الشمس", "النجوم", "الغيوم"],
        correct: "الشمس",
        explanation: "الشمس هي المصدر الرئيسي للضوء والحرارة على الأرض، وتوفر الطاقة اللازمة لاستمرار الحياة."
    }
];

// ==============================
// متغيرات الامتحان
// ==============================

let current = 0;
let useranswer = [];
let submittedd = false;

let left;

let studentFullName = "";
let studentCodeValue = "";
let studentClassValue = "";

let finalScore = 0;
let finalPercentage = 0;

// ==============================
// عناصر صفحة الامتحان
// ==============================

let question = document.getElementById("questionn");
let answers = document.getElementById("answers");

let prev = document.getElementById("previous");
let next = document.getElementById("next");
let submit = document.getElementById("submit");

let timer = document.getElementById("timer");
let result = document.getElementById("result");

const studentCode = document.getElementById("student-code");
const studentClass = document.getElementById("student-class");
const studentName = document.getElementById("student-name");

const startExam = document.getElementById("start-exam");

const studentLogin = document.querySelector(".student-login");
const examContent = document.querySelector(".exam-content");

// ==============================
// عرض السؤال والإجابات
// ==============================

function exam() {

    question.innerHTML = questions[current].question;

    document.getElementById("question-number").innerHTML =
        `السؤال ${current + 1} من ${questions.length}`;

    document.getElementById("progress").style.width =
        `${((current + 1) / questions.length) * 100}%`;

    answers.innerHTML = "";

    questions[current].answer.forEach(element => {

        let btn = document.createElement("button");

        btn.innerHTML = element;

        answers.appendChild(btn);

        if (useranswer[current] === element) {
            btn.classList.add("selected");
        }

        // إظهار الإجابات الصحيحة والخاطئة بعد التسليم
        if (submittedd === true) {

            if (element === questions[current].correct) {
                btn.classList.add("correct");
            }

            else if (useranswer[current] === element) {
                btn.classList.add("wrong");
            }

        }

        btn.addEventListener("click", () => {

            if (submittedd === true) {
                return;
            }

            useranswer[current] = element;

            exam();

        });

    });

}

// ==============================
// الانتقال بين الأسئلة
// ==============================

if (next) {

    next.addEventListener("click", (eo) => {

        eo.preventDefault();

        if (current < questions.length - 1) {

            current++;

            exam();

        }

    });

}

if (prev) {

    prev.addEventListener("click", (eo) => {

        eo.preventDefault();

        if (current > 0) {

            current--;

            exam();

        }

    });

}

// ==============================
// إنهاء الامتحان وحساب الدرجة
// ==============================

function finish() {

    if (submittedd === true) {
        return;
    }

    submittedd = true;

    clearInterval(left);

    let score = 0;

    for (let i = 0; i < questions.length; i++) {

        if (useranswer[i] === questions[i].correct) {

            score++;

        }

    }

    let percentage = Math.round((score / questions.length) * 100);

    finalScore = score;

    finalPercentage = percentage;

    // إرسال النتيجة إلى Google Sheets

    let data = new URLSearchParams();

    data.append("action", "finish");
    data.append("studentName", studentFullName);
    data.append("studentCode", studentCodeValue);
    data.append("studentClass", studentClassValue);
    data.append("examName", "امتحان تجريبي");
    data.append("score", finalScore + " من " + questions.length);
    data.append("questionResults", JSON.stringify(
    questions.map((item, i) => useranswer[i] === item.correct)
));

    let img = new Image();

    img.src =
        "https://script.google.com/macros/s/AKfycbzTLwhV5-1g8PuuZwTP6RmTDsTNtan6F2w3bryPTMmVNEaj6QhJNYHDcanuhXPT7lo/exec?"
        + data.toString();

    // رسالة النتيجة

    let message = "";

    if (percentage >= 90) {

        message = "اي الحلاوة والطعامة دي";

    } else if (percentage >= 75) {

        message = "جامد عايز اللي بعده أعلى";

    } else if (percentage >= 50) {

        message = "الدرس عايز يتراجع";

    } else {

        message = "طب ينفع كدا يعني";

    }

    // عرض النتيجة

    result.innerHTML = `
        <h3>اسم الطالب: ${studentFullName}</h3>

        <h2 class="result-title">انتهى الامتحان!</h2>

        <p class="result-label">درجتك النهائية</p>

        <div class="result-score">
            ${score} / ${questions.length}
        </div>

        <p class="result-percent">${percentage}%</p>

        <div class="result-track">
            <div class="result-fill" style="width: ${percentage}%"></div>
        </div>

        <p class="result-message">${message}</p>
    `;
showReview();
}

// ==============================
// زر تسليم الامتحان
// ==============================

if (submit) {

    submit.addEventListener("click", (eo) => {

        eo.preventDefault();

        finish();

    });

}

// ==============================
// بدء الامتحان
// ==============================

function beginExam() {

    studentLogin.style.display = "none";

    examContent.style.display = "block";

    exam();

    let time = 1500;

    timer.innerHTML = "25:00";

    left = setInterval(() => {

        time--;

        timer.innerHTML =
            Math.floor(time / 60) + ":" +
            String(time % 60).padStart(2, "0");

        if (time <= 0) {

            clearInterval(left);

            finish();

        }

    }, 1000);

}

// ==============================
// التحقق من دخول الطالب
// ==============================

function examCheckCallback(data) {

    if (data.used === true) {

        alert("عارفك وهجيبك");

        startExam.disabled = false;

        return;

    }

    beginExam();

}

// ==============================
// تسجيل بيانات الطالب
// ==============================

if (startExam) {

    startExam.addEventListener("click", () => {

        if (studentName.value.trim() === "") {

            alert("اكتب اسمك الأول");

            return;

        }

        if (studentCode.value.trim() === "") {

            alert("اكتب كود الطالب");

            return;

        }

        if (studentClass.value.trim() === "") {

            alert("اكتب الصف الدراسي");

            return;

        }

        studentFullName = studentName.value.trim();

        studentCodeValue = studentCode.value.trim();

        studentClassValue = studentClass.value.trim();

        startExam.disabled = true;

        let data = new URLSearchParams();

        data.append("action", "check");
        data.append("studentName", studentFullName);
        data.append("studentCode", studentCodeValue);
        data.append("studentClass", studentClassValue);
        data.append("examName", "امتحان تجريبي");

        let script = document.createElement("script");

        script.src =
            "https://script.google.com/macros/s/AKfycbzTLwhV5-1g8PuuZwTP6RmTDsTNtan6F2w3bryPTMmVNEaj6QhJNYHDcanuhXPT7lo/exec?"
            + data.toString();

        script.onerror = () => {

            alert("حصلت مشكلة في التحقق، حاول مرة تانية");

            startExam.disabled = false;

        };

        document.body.appendChild(script);

    });

}

// ==============================
// الوضع الليلي
// ==============================

const darkModeBtn = document.getElementById("dark-mode-btn");

// تطبيق الوضع المحفوظ

if (localStorage.getItem("darkMode") === "on") {

    document.documentElement.classList.add("dark-mode");

}

// التبديل بين الوضعين

if (darkModeBtn) {

    darkModeBtn.addEventListener("click", () => {

        document.documentElement.classList.toggle("dark-mode");

        if (document.documentElement.classList.contains("dark-mode")) {

            localStorage.setItem("darkMode", "on");

        } else {

            localStorage.setItem("darkMode", "off");

        }

    });

}




function showReview() {

    let review = document.getElementById("review");

    review.innerHTML = "<h2>مراجعة الإجابات</h2>";

    questions.forEach((item, i) => {

        let reviewQuestion = document.createElement("div");

        reviewQuestion.classList.add("question-card");

        reviewQuestion.innerHTML = `
            <h3>${item.question}</h3>
        `;

        item.answer.forEach(element => {

            let answer = document.createElement("div");

            answer.innerHTML = element;

            if (element === item.correct) {

                answer.classList.add("correct");

            } else if (useranswer[i] === element) {

                answer.classList.add("wrong");

            }

            reviewQuestion.appendChild(answer);

        });

        let explanation = document.createElement("p");

        explanation.innerHTML = `
            <strong>التفسير:</strong> ${item.explanation}
        `;

        reviewQuestion.appendChild(explanation);

        review.appendChild(reviewQuestion);

    });

}

    });

}
