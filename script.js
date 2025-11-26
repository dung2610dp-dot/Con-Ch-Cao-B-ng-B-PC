// Dữ liệu câu hỏi (Chủ đề Thanh Hóa, Nam Định và các yếu tố liên quan)
const questions = [
    {
        question: "Biển số xe '36' gắn liền với tỉnh thành nào của Việt Nam?",
        answers: [
            { text: "Hà Nội", correct: false },
            { text: "Thanh Hóa", correct: true },
            { text: "Nghệ An", correct: false },
            { text: "Hải Phòng", correct: false },
        ]
    },
    {
        question: "Món ăn đặc sản nào sau đây thường được nhắc đến khi nói về Thanh Hóa, đặc biệt là loại được cuốn bằng lá chuối?",
        answers: [
            { text: "Bánh gật gù", correct: false },
            { text: "Phở cuốn", correct: false },
            { text: "Nem chua", correct: true },
            { text: "Bánh đa cua", correct: false },
        ]
    },
    {
        question: "Tỉnh thành nào có biển số '18' và là quê hương của món Phở truyền thống nổi tiếng?",
        answers: [
            { text: "Thái Bình", correct: false },
            { text: "Nam Định", correct: true },
            { text: "Hải Dương", correct: false },
            { text: "Ninh Bình", correct: false },
        ]
    },
    {
        question: "Thuật ngữ '2 Ngón' (2-Fingers) thường được sử dụng trong cộng đồng game thủ để ám chỉ điều gì?",
        answers: [
            { text: "Cách cầm chuột chuyên nghiệp", correct: false },
            { text: "Chế độ chơi khó nhất", correct: false },
            { text: "Cách điều khiển game trên màn hình cảm ứng/điện thoại", correct: true },
            { text: "Tên một nhân vật trong game", correct: false },
        ]
    },
    {
        question: "Streamer nổi tiếng 'Độ Mixi' còn được biết đến với biệt danh nào trong cộng đồng Tộc Trưởng?",
        answers: [
            { text: "Ông Hoàng Game", correct: false },
            { text: "Tộc Trưởng", correct: true },
            { text: "Anh Ba", correct: false },
            { text: "Ngôi Sao Streamer", correct: false },
        ]
    },
    {
        question: "Yếu tố giao thông quan trọng nào đã góp phần phát triển kinh tế và du lịch tại Thanh Hóa?",
        answers: [
            { text: "Cảng hàng không quốc tế", correct: false },
            { text: "Đường hầm xuyên núi", correct: false },
            { text: "Tuyến đường tàu Bắc Nam", correct: true },
            { text: "Hệ thống cáp treo", correct: false },
        ]
    }
];

// --- KHỞI TẠO CÁC BIẾN VÀ PHẦN TỬ DOM ---

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const scoreDisplay = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

// --- HÀM KHỞI ĐỘNG VÀ HIỂN THỊ ---

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.innerText = score;
    nextButton.innerHTML = "Tiếp theo";
    nextButton.classList.add("hide");
    showQuestion();
}

function showQuestion() {
    resetState(); 
    
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextButton.classList.add("hide");
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

// --- XỬ LÝ SỰ KIỆN ---

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    // Vô hiệu hóa tất cả các nút sau khi chọn và highlight đáp án đúng
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct"); 
        }
        button.disabled = true; 
    });

    scoreDisplay.innerText = score;
    nextButton.classList.remove("hide");
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion(); 
    } else {
        showScore(); 
    }
}

function showScore() {
    resetState();
    questionElement.innerHTML = `🎉 Bạn đã hoàn thành! Bạn đạt ${score} trên ${questions.length} câu.`;
    nextButton.innerHTML = "Chơi lại";
    nextButton.classList.remove("hide");
}

// --- LẮNG NGHE SỰ KIỆN NÚT "TIẾP THEO" ---

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz(); // Bắt đầu lại game
    }
});


// KHỞI ĐỘNG GAME LẦN ĐẦU
startQuiz();