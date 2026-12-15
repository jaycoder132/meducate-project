
// =======================================
// MEDUCATE - PART 02
// Interactive Health Learning Modules
// =======================================

// 1. EDUCATIONAL CONTENT

// MEDUCATE 2.0 - LEARNING LANGUAGE
let currentLanguage = "en";
let topics = englishTopics;



// 2. SAVED PROGRESS

const storageKey = "meducate-completed";
let completed = [];

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) {
    completed = saved.filter(id => topics[id]);
  }
} catch {
  completed = [];
}


// 3. FIND HTML ELEMENTS

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const courseCards = document.querySelectorAll(".course-card");

const lessonPanel = document.getElementById("lessonPanel");
const lessonTitle = document.getElementById("lessonTitle");
const lessonDescription = document.getElementById("lessonDescription");

const contentTitle = document.getElementById("contentTitle");
const contentBody = document.getElementById("contentBody");

const knowledgeCheck = document.getElementById("knowledgeCheck");
const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const answerFeedback = document.getElementById("answerFeedback");

const previousButton = document.getElementById("previousButton");
const nextButton = document.getElementById("nextButton");

let currentTopic = null;
let currentLesson = 0;
let selectedAnswer = null;
let answerChecked = false;


// 4. SEARCH AND FILTER

function filterTopics() {
  const search = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  let visible = 0;

  courseCards.forEach(card => {
    const matchesSearch = card.dataset.title.includes(search);
    const matchesCategory =
      category === "all" || card.dataset.category === category;

    card.hidden = !(matchesSearch && matchesCategory);

    if (!card.hidden) visible++;
  });

  document.getElementById("topicCount").textContent =
    `${visible} topic${visible === 1 ? "" : "s"}`;

  document.getElementById("emptyMessage").hidden = visible > 0;
}

searchInput.addEventListener("input", filterTopics);
categoryFilter.addEventListener("change", filterTopics);


// 5. OPEN A TOPIC

function openTopic(topicId) {
  if (!topics[topicId]) return;

  // Hide dashboard sections
  document.getElementById("communityInfo").hidden = true;
  document.getElementById("courses").hidden = true;
  document.querySelector(".welcome-banner").hidden = true;
  document.querySelector(".stats-grid").hidden = true;

  // Hide other features
  document.getElementById("mythFactSection").hidden = true;
  document.getElementById("simulatorSection").hidden = true;

  // Set the selected learning topic
  currentTopic = topicId;
  currentLesson = 0;

  lessonTitle.textContent = topics[topicId].title;
  lessonDescription.textContent = topics[topicId].description;

  // Display the learning module
  lessonPanel.hidden = false;

  showLesson();

  lessonPanel.scrollIntoView({
    behavior: "smooth"
  });
}


// 6. DISPLAY A LESSON

function showLesson() {
  const topic = topics[currentTopic];
  const totalSteps = topic.lessons.length + 1;

  const isQuestion = currentLesson === topic.lessons.length;

  const percentage = Math.round(
    (currentLesson / totalSteps) * 100
  );

  document.getElementById("lessonCounter").textContent =
    `Step ${currentLesson + 1} of ${totalSteps}`;

  document.getElementById("lessonPercentage").textContent =
    percentage + "%";

  document.getElementById("lessonProgressBar").style.width =
    percentage + "%";

  // Build the lesson navigation
  const navigation = document.getElementById("lessonNavigation");
  navigation.innerHTML = "";

  const names = topic.lessons.map(lesson => lesson.title);
  names.push(currentLanguage === "fil" ? "Pagsusuri ng Kaalaman" : "Knowledge Check");

  names.forEach((name, index) => {
    const button = document.createElement("button");

    button.className = "lesson-nav-button";
    button.textContent = `${index + 1}. ${name}`;

    if (index === currentLesson) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      currentLesson = index;
      showLesson();
    });

    navigation.appendChild(button);
  });

  // Show lesson or knowledge check
  if (!isQuestion) {
    const lesson = topic.lessons[currentLesson];

    document.getElementById("lessonBadge").textContent =
      `LESSON ${String(currentLesson + 1).padStart(2, "0")}`;

    contentTitle.textContent = lesson.title;
    contentBody.innerHTML = "";

    const paragraph = document.createElement("p");
    paragraph.textContent = lesson.text;
    contentBody.appendChild(paragraph);

    const list = document.createElement("ul");

    lesson.points.forEach(point => {
      const item = document.createElement("li");
      item.textContent = point;
      list.appendChild(item);
    });

    contentBody.appendChild(list);

    const tip = document.createElement("div");
    tip.className = "health-tip";

    const tipTitle = document.createElement("strong");
    tipTitle.textContent = "Health Tip";

    const tipText = document.createElement("p");
    tipText.textContent = lesson.tip;

    tip.appendChild(tipTitle);
    tip.appendChild(tipText);
    contentBody.appendChild(tip);

    knowledgeCheck.hidden = true;

  } else {
    document.getElementById("lessonBadge").textContent =
      "KNOWLEDGE CHECK";

    contentTitle.textContent = currentLanguage === "fil" ? "Subukin ang Iyong Kaalaman" : "Test Your Knowledge";
    contentBody.innerHTML = "";

    knowledgeCheck.hidden = false;
    showQuestion();
  }

  previousButton.disabled = currentLesson === 0;

  nextButton.textContent = isQuestion
    ? "Finish Module ✓"
    : "Next Lesson →";

  nextButton.disabled = isQuestion && !answerChecked;
  showModuleReferences();
  updateLearningLabels();
}


// 7. DISPLAY THE KNOWLEDGE CHECK

function showQuestion() {
  const question = topics[currentTopic].question;

  selectedAnswer = null;
  answerChecked = false;

  questionText.textContent = question.text;
  answerOptions.innerHTML = "";
  answerFeedback.textContent = "";
  answerFeedback.className = "";

  question.options.forEach((option, index) => {
    const button = document.createElement("button");

    button.className = "answer-option";
    button.textContent = option;

    button.addEventListener("click", () => {
      if (answerChecked) return;

      selectedAnswer = index;

      document.querySelectorAll(".answer-option").forEach(btn => {
        btn.classList.remove("chosen");
      });

      button.classList.add("chosen");
    });

    answerOptions.appendChild(button);
  });
}


// 8. CHECK THE ANSWER
  document.getElementById("checkAnswerButton")
    .addEventListener("click", () => {
      const isFilipino = currentLanguage === "fil";
      if (selectedAnswer === null) {
        answerFeedback.textContent = isFilipino
          ? "Pumili muna ng sagot."
          : "Please select an answer first.";
        return;
      }
      const question =
        topics[currentTopic].question;
      const correct =
        selectedAnswer === question.correct;
      if (correct) {
        answerFeedback.textContent =
          (
            isFilipino
              ? "Tama! "
              : "Correct! "
          ) + question.explanation;
        answerFeedback.className = "correct";
        answerChecked = true;
        nextButton.disabled = false;
      } else {
        answerFeedback.textContent =
          (
            isFilipino
              ? "Subukan muli. "
              : "Not quite. Try again. "
          ) + question.explanation;
        answerFeedback.className = "incorrect";
        answerChecked = false;
        nextButton.disabled = true;
      }
    });



// 9. PREVIOUS AND NEXT BUTTONS

previousButton.addEventListener("click", () => {
  if (currentLesson > 0) {
    currentLesson--;
    showLesson();
  }
});

nextButton.addEventListener("click", () => {
  const totalLessons = topics[currentTopic].lessons.length;

  if (currentLesson < totalLessons) {
    currentLesson++;
    showLesson();
  } else if (answerChecked) {
    completeModule();
  }
});


// 10. COMPLETE THE MODULE

function completeModule() {
  if (!completed.includes(currentTopic)) {
    completed.push(currentTopic);

    localStorage.setItem(
      storageKey,
      JSON.stringify(completed)
    );
  }

  updateProgress();

  document.getElementById("lessonProgressBar").style.width = "100%";
  document.getElementById("lessonPercentage").textContent = "100%";

  alert(
    currentLanguage === "fil"
      ? "Mahusay! Natapos mo ang aralin sa Meducate."
      : "Congratulations! You completed this Meducate module."
  );

  returnToDashboard();
}


// 11. UPDATE DASHBOARD PROGRESS

function updateProgress() {
  const total = Object.keys(topics).length;
  const count = completed.length;
  const percentage = Math.round((count / total) * 100);

  document.getElementById("totalTopics").textContent = total;
  document.getElementById("completedTopics").textContent = count;
  document.getElementById("progressPercent").textContent =
    percentage + "%";

  Object.keys(topics).forEach(id => {
    const done = completed.includes(id);

    document.getElementById(`bar-${id}`).style.width =
      done ? "100%" : "0%";

    document.getElementById(`status-${id}`).textContent =
      done ? "Completed" : "Not Started";

    const button = document.querySelector(
      `.course-button[data-topic="${id}"]`
    );

    button.textContent = done
      ? "Review Topic →"
      : "Start Learning →";
  });
}


// 12. RETURN TO DASHBOARD

function returnToDashboard() {
  restoreDashboard();

  document.getElementById("courses").scrollIntoView({
    behavior: "smooth"
  });
}

document.getElementById("backButton")
  .addEventListener("click", returnToDashboard);


// 13. CONNECT START LEARNING BUTTONS

document.querySelectorAll(".course-button").forEach(button => {
  button.addEventListener("click", () => {
    openTopic(button.dataset.topic);
  });
});


// 14. MAIN SIDEBAR NAVIGATION

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", event => {
    event.preventDefault();

    const section = link.dataset.section;

    if (section === "dashboard") {
      restoreDashboard();

      window.scrollTo({ top: 0, behavior: "smooth" });

    } else if (section === "topics") {
      restoreDashboard();
      document.getElementById("courses").scrollIntoView({
        behavior: "smooth"
      });

    } else if (section === "progress") {
      restoreDashboard();
      document.querySelector(".stats-grid").scrollIntoView({
        behavior: "smooth"
      });

    } else if (section === "challenges") {
      openChallengeHome();
      
    } else if (section === "simulator") {
      openSimulator();
    }

    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
  });
});


// 15. INITIALIZE THE DASHBOARD

updateProgress();


// ==========================================
// MEDUCATE 2.0 - REVISION 03
// HEALTH MISINFORMATION DETECTIVE
// ==========================================

// 1. CHALLENGE VARIABLES

let detectiveLanguage = "en";
let challengeTopic = null;
let questionIndex = 0;
let challengeScore = 0;
let questionAnswered = false;
let selectedClassification = null;
let detectiveHistory = [];


// 2. FIND HTML ELEMENTS

const mythFactSection =
  document.getElementById("mythFactSection");

const challengeHome =
  document.getElementById("challengeHome");

const challengeGame =
  document.getElementById("challengeGame");

const challengeResults =
  document.getElementById("challengeResults");

const nextQuestionButton =
  document.getElementById("nextQuestionButton");

const detectiveButtons =
  document.querySelectorAll(".detective-option");


// 3. TRANSLATION HELPER

function detectiveText(en, fil) {
  return detectiveLanguage === "fil" ? fil : en;
}

function getDetectiveText(content) {
  return content[detectiveLanguage];
}


// 4. TOPIC NAMES

function getDetectiveTopicName(topicId) {

  const names = {

    hypertension: bilingual(
      "Understanding Hypertension",
      "Pag-unawa sa Hypertension"
    ),

    diabetes: bilingual(
      "Healthy Filipino Lifestyle",
      "Malusog na Pamumuhay ng Pilipino"
    ),

    medication: bilingual(
      "Medication Safety",
      "Ligtas na Paggamit ng Gamot"
    ),

    literacy: bilingual(
      "Digital Health Literacy",
      "Impormasyong Pangkalusugan Online"
    )

  };

  return getDetectiveText(names[topicId]);

}


// 5. CLASSIFICATION NAMES

function classificationName(answer) {

  const names = {

    reliable: bilingual(
      "Reliable Information",
      "Mapagkakatiwalaang Impormasyon"
    ),

    misleading: bilingual(
      "Misleading Information",
      "Mapanlinlang na Impormasyon"
    ),

    verify: bilingual(
      "Needs Verification",
      "Kailangan Pang Suriin"
    )

  };

  return getDetectiveText(names[answer]);

}


// 6. UPDATE INTERFACE LANGUAGE

function updateDetectiveLabels() {

  const labels = {

    backFromChallenge: [
      "← Back to Dashboard",
      "← Bumalik sa Dashboard"
    ],

    detectiveTitle: [
      "Health Misinformation Detective",
      "Detektib ng Impormasyong Pangkalusugan"
    ],

    detectiveDescription: [
      "Learn to identify misleading health information and make informed health decisions.",
      "Matutong kumilala ng maling impormasyong pangkalusugan at gumawa ng wastong desisyon."
    ],

    detectiveWelcome: [
      "Become a Health Misinformation Detective!",
      "Maging Detektib ng Impormasyong Pangkalusugan!"
    ],

    detectiveIntro: [
      "Examine fictional online posts, identify warning signs, and learn how to verify health claims.",
      "Suriin ang mga halimbawang online post, kilalanin ang mga babala, at matutong magkumpirma ng impormasyon."
    ],

    detectiveNotice: [
      "All posts, accounts, and messages in this activity are fictional and created for educational purposes.",
      "Ang lahat ng post, account, at mensahe sa aktibidad na ito ay gawa-gawa para sa layuning pang-edukasyon."
    ],

    detectiveChooseTitle: [
      "Choose Your Challenge",
      "Pumili ng Hamon"
    ],

    detectiveBadge: [
      "ANALYZE THE CLAIM",
      "SURIIN ANG PAHAYAG"
    ],

    detectiveQuestion: [
      "How would you classify this information?",
      "Paano mo susuriin ang impormasyong ito?"
    ],

    detectiveInstruction: [
      "Examine the claim and its source before choosing your answer.",
      "Suriin ang pahayag at pinagmulan nito bago pumili ng sagot."
    ],

    reliableLabel: [
      "Reliable Information",
      "Mapagkakatiwalaang Impormasyon"
    ],

    reliableDescription: [
      "Supported by credible evidence",
      "May sapat at mapagkakatiwalaang ebidensiya"
    ],

    misleadingLabel: [
      "Misleading Information",
      "Mapanlinlang na Impormasyon"
    ],

    misleadingDescription: [
      "Contains false or harmful claims",
      "May mali o mapanganib na pahayag"
    ],

    verifyLabel: [
      "Needs Verification",
      "Kailangan Pang Suriin"
    ],

    verifyDescription: [
      "Not enough information to decide",
      "Kulang ang impormasyon upang makapagpasya"
    ],

    fictionalLabel: [
      "FICTIONAL EXAMPLE",
      "HALIMBAWANG GAWA-GAWA"
    ],

    postMetadata: [
      "Simulated online content",
      "Halimbawang online content"
    ],

    socialDisclaimer: [
      "Educational simulation - not an actual post.",
      "Halimbawang pang edukasyon - hindi tunay na post."
    ],

    cluesTitle: [
      "Important Clues",
      "Mahahalagang Palatandaan"
    ],

    verificationTitle: [
      "What Should You Do?",
      "Ano ang Dapat Mong Gawin?"
    ],

    detectiveSourceTitle: [
      "Credible Reference",
      "Mapagkakatiwalaang Sanggunian"
    ],

    detectiveResultTitle: [
      "Challenge Completed!",
      "Natapos Mo ang Hamon!"
    ],

    detectiveResultDescription: [
      "You have completed the misinformation challenge.",
      "Natapos mo ang hamon sa pagsusuri ng impormasyon."
    ],

    correctCasesLabel: [
      "Correct Classifications",
      "Mga Tamang Sagot"
    ],

    reviewCasesLabel: [
      "Cases to Review",
      "Mga Kasong Dapat Balikan"
    ],

    playAgainButton: [
      "Play Again ↻",
      "Subukan Muli ↻"
    ],

    chooseAnotherButton: [
      "Choose Another Topic",
      "Pumili ng Ibang Paksa"
    ]

  };

  Object.entries(labels).forEach(([id, text]) => {

    document.getElementById(id).textContent =
      detectiveText(text[0], text[1]);

  });


  // Translate topic cards

  document.querySelectorAll(".challenge-topic-card")
    .forEach(card => {

      const topicId = card.dataset.challenge;

      card.querySelector("strong").textContent =
        getDetectiveTopicName(topicId);

      card.querySelector("small").textContent =
        detectiveText("5 Cases", "5 Kaso");

      card.querySelector(".challenge-start").textContent =
        detectiveText(
          "Start Challenge →",
          "Simulan ang Hamon →"
        );

    });


  // Highlight selected language

  const englishButton =
    document.getElementById("detectiveEnglish");

  const filipinoButton =
    document.getElementById("detectiveFilipino");

  englishButton.classList.toggle(
    "active",
    detectiveLanguage === "en"
  );

  filipinoButton.classList.toggle(
    "active",
    detectiveLanguage === "fil"
  );

  englishButton.setAttribute(
    "aria-pressed",
    detectiveLanguage === "en"
  );

  filipinoButton.setAttribute(
    "aria-pressed",
    detectiveLanguage === "fil"
  );

  mythFactSection.lang = detectiveLanguage;

}


// 7. CHANGE CHALLENGE LANGUAGE

function changeDetectiveLanguage(language) {

  if (language !== "en" && language !== "fil") return;

  detectiveLanguage = language;

  updateDetectiveLabels();

  // Refresh the current screen without resetting score

  if (!challengeGame.hidden) {
    renderDetectiveCase();
  }

  if (!challengeResults.hidden) {
    showChallengeResults();
  }

}


// 8. OPEN CHALLENGE HOME

function openChallengeHome() {

  document.getElementById("communityInfo").hidden = true;
  document.getElementById("simulatorSection").hidden = true;
  document.getElementById("courses").hidden = true;

  document.querySelector(".stats-grid").hidden = true;
  document.querySelector(".welcome-banner").hidden = true;

  lessonPanel.hidden = true;

  mythFactSection.hidden = false;

  challengeHome.hidden = false;
  challengeGame.hidden = true;
  challengeResults.hidden = true;

  // Follow the learning module language when available

  detectiveLanguage = currentLanguage;

  updateDetectiveLabels();

  mythFactSection.scrollIntoView({
    behavior: "smooth"
  });

}


// 9. RESTORE DASHBOARD

function restoreDashboard() {

  mythFactSection.hidden = true;

  document.getElementById("simulatorSection").hidden = true;

  lessonPanel.hidden = true;

  document.getElementById("communityInfo").hidden = false;
  document.getElementById("courses").hidden = false;

  document.querySelector(".stats-grid").hidden = false;
  document.querySelector(".welcome-banner").hidden = false;

  // Highlight the Dashboard navigation link

  document.querySelectorAll(".nav-link")
    .forEach(link => {

      link.classList.toggle(
        "active",
        link.dataset.section === "dashboard"
      );

    });

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// 10. START CHALLENGE

function startChallenge(topicId) {

  if (!detectiveCases[topicId]) return;

  challengeTopic = topicId;
  questionIndex = 0;
  challengeScore = 0;
  questionAnswered = false;
  selectedClassification = null;
  detectiveHistory = [];

  challengeHome.hidden = true;
  challengeResults.hidden = true;
  challengeGame.hidden = false;

  renderDetectiveCase();

  challengeGame.scrollIntoView({
    behavior: "smooth"
  });

}


// 11. DISPLAY CURRENT CASE

function renderDetectiveCase() {

  const cases = detectiveCases[challengeTopic];
  const currentCase = cases[questionIndex];

  document.getElementById("gameTopicName").textContent =
    getDetectiveTopicName(challengeTopic);

  document.getElementById("gameScore").textContent =
    detectiveText("Score: ", "Puntos: ") + challengeScore;

  document.getElementById("gameQuestionCounter").textContent =
    detectiveText(
      `Case ${questionIndex + 1} of ${cases.length}`,
      `Kaso ${questionIndex + 1} sa ${cases.length}`
    );

  const completedCases =
    questionIndex + (questionAnswered ? 1 : 0);

  const percentage = Math.round(
    completedCases / cases.length * 100
  );

  document.getElementById("gameProgressPercent").textContent =
    percentage + "%";

  document.getElementById("gameProgressFill").style.width =
    percentage + "%";


  // Display the fictional post

  document.getElementById("postPlatform").textContent =
    currentCase.platform;

  document.getElementById("postAuthor").textContent =
    currentCase.author;

  document.getElementById("postAvatar").textContent =
    currentCase.author.charAt(0);

  document.getElementById("postContent").textContent =
    getDetectiveText(currentCase.content);


  // Optional post photograph

  const image = document.getElementById("postImage");

  if (currentCase.image) {

    image.onerror = () => {
      image.hidden = true;
    };

    image.hidden = false;
    image.src = currentCase.image;

  } else {

    image.hidden = true;
    image.removeAttribute("src");

  }


  // Fictional engagement information

  const engagement =
    document.getElementById("postEngagement");

  engagement.hidden =
    currentCase.platform === "Messenger Message";

  document.getElementById("postLikes").textContent =
    detectiveText(
      "1.2K simulated reactions",
      "1.2K halimbawang reactions"
    );

  document.getElementById("postShares").textContent =
    detectiveText(
      "850 simulated shares",
      "850 halimbawang shares"
    );


  // Change the post appearance by platform

  const socialPost = document.getElementById("socialPost");

  socialPost.className = "social-post";

  if (currentCase.platform === "Messenger Message") {

    socialPost.classList.add("messenger-style");

  } else if (currentCase.platform === "Online Advertisement") {

    socialPost.classList.add("advertisement-style");

  } else {

    socialPost.classList.add("facebook-style");

  }


  // Reset or restore answer appearance

  detectiveButtons.forEach(button => {

    button.disabled = questionAnswered;

    button.classList.remove(
      "selected",
      "correct-choice",
      "incorrect-choice"
    );

    if (questionAnswered) {

      if (button.dataset.answer === currentCase.answer) {
        button.classList.add("correct-choice");
      }

      if (
        button.dataset.answer === selectedClassification &&
        selectedClassification !== currentCase.answer
      ) {
        button.classList.add("incorrect-choice");
      }

    }

  });


  // Show feedback only after answering

  document.getElementById("gameFeedback").hidden =
    !questionAnswered;

  nextQuestionButton.hidden = !questionAnswered;

  nextQuestionButton.textContent =
    questionIndex === cases.length - 1
      ? detectiveText(
          "View Results →",
          "Tingnan ang Resulta →"
        )
      : detectiveText(
          "Next Case →",
          "Susunod na Kaso →"
        );

  if (questionAnswered) {
    showDetectiveFeedback();
  }

}


// 12. CHECK SELECTED CLASSIFICATION

function submitChallengeAnswer(answer) {

  if (questionAnswered) return;

  const currentCase =
    detectiveCases[challengeTopic][questionIndex];

  questionAnswered = true;
  selectedClassification = answer;

  const correct = answer === currentCase.answer;

  if (correct) {
    challengeScore += 10;
  }

  detectiveHistory.push({

    index: questionIndex,
    selected: answer,
    correct: correct

  });

  renderDetectiveCase();

  document.getElementById("gameFeedback")
    .scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

}


// 13. SHOW EDUCATIONAL FEEDBACK

function showDetectiveFeedback() {

  const currentCase =
    detectiveCases[challengeTopic][questionIndex];

  const correct =
    selectedClassification === currentCase.answer;

  const feedback =
    document.getElementById("gameFeedback");

  feedback.hidden = false;

  feedback.className = correct
    ? "game-feedback detective-feedback correct"
    : "game-feedback detective-feedback incorrect";

  document.getElementById("feedbackTitle").textContent =
    correct
      ? detectiveText(
          "Correct Classification! +10 Points",
          "Tamang Sagot! +10 Puntos"
        )
      : detectiveText(
          "Correct classification: ",
          "Tamang sagot: "
        ) + classificationName(currentCase.answer);

  document.getElementById("feedbackExplanation").textContent =
    getDetectiveText(currentCase.explanation);


  // Create the warning signs or credibility clues

  const clueList =
    document.getElementById("warningSigns");

  clueList.innerHTML = "";

  currentCase.clues.forEach(clue => {

    const item = document.createElement("li");

    item.textContent = getDetectiveText(clue);

    clueList.appendChild(item);

  });


  // Recommended action

  document.getElementById("verificationAdvice").textContent =
    getDetectiveText(currentCase.advice);


  // Credible source

  const source =
    detectiveSources[currentCase.source];

  const sourceLink =
    document.getElementById("detectiveSourceLink");

  sourceLink.href = source.url;
  sourceLink.textContent = source.name + " ↗";

}


// 14. NEXT CASE

function nextChallengeQuestion() {

  if (!questionAnswered) return;

  const total = detectiveCases[challengeTopic].length;

  if (questionIndex < total - 1) {

    questionIndex++;
    questionAnswered = false;
    selectedClassification = null;

    renderDetectiveCase();

    challengeGame.scrollIntoView({
      behavior: "smooth"
    });

  } else {

    showChallengeResults();

  }

}


// 15. DISPLAY RESULTS

function showChallengeResults() {

  challengeGame.hidden = true;
  challengeResults.hidden = false;

  const cases = detectiveCases[challengeTopic];

  const total = cases.length;
  const maximumScore = total * 10;

  const correctCount =
    detectiveHistory.filter(item => item.correct).length;

  const incorrectCount =
    total - correctCount;

  const percentage = Math.round(
    challengeScore / maximumScore * 100
  );

  document.getElementById("finalScore").textContent =
    `${challengeScore} / ${maximumScore} (${percentage}%)`;

  document.getElementById("correctCases").textContent =
    correctCount;

  document.getElementById("reviewCases").textContent =
    incorrectCount;

  let message;

  if (percentage === 100) {

    message = detectiveText(
      "Excellent! You correctly classified every health claim.",
      "Mahusay! Tama ang pagsusuri mo sa lahat ng pahayag."
    );

  } else if (percentage >= 60) {

    message = detectiveText(
      "Good effort! Review the cases below to strengthen your verification skills.",
      "Magaling! Balikan ang mga kaso sa ibaba upang mapahusay ang iyong pagsusuri."
    );

  } else {

    message = detectiveText(
      "Keep learning. Practice checking sources and identifying misleading claims.",
      "Patuloy na matuto. Magsanay sa pagsusuri ng sanggunian at maling impormasyon."
    );

  }

  document.getElementById("resultMessage").textContent =
    message;


  // Review incorrectly classified cases

  const review =
    document.getElementById("detectiveReview");

  review.innerHTML = "";

  const incorrectCases =
    detectiveHistory.filter(item => !item.correct);

  if (incorrectCases.length > 0) {

    const heading = document.createElement("h3");

    heading.textContent = detectiveText(
      "Review Your Answers",
      "Balikan ang Iyong mga Sagot"
    );

    review.appendChild(heading);

    incorrectCases.forEach(item => {

      const currentCase = cases[item.index];

      const card = document.createElement("div");

      card.className = "detective-review-card";

      const title = document.createElement("strong");

      title.textContent = detectiveText(
        `Case ${item.index + 1}`,
        `Kaso ${item.index + 1}`
      );

      const claim = document.createElement("p");

      claim.textContent =
        getDetectiveText(currentCase.content);

      const classification = document.createElement("p");

      classification.className = "review-classification";

      classification.textContent =
        detectiveText(
          "Correct classification: ",
          "Tamang sagot: "
        ) + classificationName(currentCase.answer);

      const explanation = document.createElement("p");

      explanation.textContent =
        getDetectiveText(currentCase.explanation);

      card.append(
        title,
        claim,
        classification,
        explanation
      );

      review.appendChild(card);

    });

  }

  challengeResults.scrollIntoView({
    behavior: "smooth"
  });

}


// 16. CONNECT ALL BUTTONS

document.querySelectorAll(".challenge-topic-card")
  .forEach(button => {

    button.addEventListener("click", () => {
      startChallenge(button.dataset.challenge);
    });

  });


detectiveButtons.forEach(button => {

  button.addEventListener("click", () => {
    submitChallengeAnswer(button.dataset.answer);
  });

});


document.getElementById("detectiveEnglish")
  .addEventListener("click", () => {
    changeDetectiveLanguage("en");
  });


document.getElementById("detectiveFilipino")
  .addEventListener("click", () => {
    changeDetectiveLanguage("fil");
  });


nextQuestionButton.addEventListener(
  "click",
  nextChallengeQuestion
);


document.getElementById("playAgainButton")
  .addEventListener("click", () => {
    startChallenge(challengeTopic);
  });


document.getElementById("chooseAnotherButton")
  .addEventListener("click", () => {

    challengeGame.hidden = true;
    challengeResults.hidden = true;
    challengeHome.hidden = false;

    updateDetectiveLabels();

    challengeHome.scrollIntoView({
      behavior: "smooth"
    });

  });


document.getElementById("backFromChallenge")
  .addEventListener("click", restoreDashboard);


// ======================================
// PART 04 - HEALTH DECISION SIMULATOR
// ======================================

// 1. OUR FICTIONAL PATIENT SCENARIOS

const simulatorCases = {

  hypertension: {
    title: "Hypertension",
    steps: [
      {
        title: "An Unexpected Blood Pressure Reading",
        situation:
          "Maria, age 52, checks her blood pressure at home. " +
          "Her reading is 150/95 mmHg. She feels well and " +
          "has no symptoms. This is her first elevated reading.",
        choices: [
          {
            text: "Ignore the reading because she feels fine.",
            safe: false,
            feedback:
              "High blood pressure often has no symptoms. " +
              "An elevated reading should not be ignored."
          },
          {
            text: "Rest quietly, check her measurement technique, and repeat the reading.",
            safe: true,
            feedback:
              "Correct. Resting quietly and repeating the " +
              "measurement using proper technique is a sensible " +
              "first step. A single reading does not establish a diagnosis."
          },
          {
            text: "Take an extra blood pressure tablet immediately.",
            safe: false,
            feedback:
              "Taking extra medication without instructions " +
              "can be dangerous."
          }
        ]
      },
      {
        title: "The Reading Remains Elevated",
        situation:
          "Maria repeats the measurement correctly. Her " +
          "blood pressure remains around 150/95 mmHg. " +
          "She still has no symptoms.",
        choices: [
          {
            text: "Arrange a healthcare consultation and keep a record of the readings.",
            safe: true,
            feedback:
              "Correct. Repeated elevated readings warrant " +
              "medical evaluation. Recording readings can help " +
              "the healthcare professional assess her blood pressure."
          },
          {
            text: "Stop checking because she feels normal.",
            safe: false,
            feedback:
              "Hypertension may remain unnoticed without " +
              "regular monitoring."
          },
          {
            text: "Borrow a friend's blood pressure medicine.",
            safe: false,
            feedback:
              "Medicines should never be borrowed or shared."
          }
        ]
      },
      {
        title: "Developing a Healthy Routine",
        situation:
          "After a consultation, Maria receives an individualized " +
          "blood pressure management plan. She wants to " +
          "support her treatment at home.",
        choices: [
          {
            text: "Stop treatment whenever her readings improve.",
            safe: false,
            feedback:
              "Treatment should not be stopped without " +
              "professional advice."
          },
          {
            text: "Use an advertised miracle supplement instead.",
            safe: false,
            feedback:
              "Unverified products should not replace " +
              "recommended treatment."
          },
          {
            text: "Follow her care plan, monitor blood pressure, and maintain healthy habits.",
            safe: true,
            feedback:
              "Correct. Following the agreed care plan and " +
              "healthy lifestyle practices supports blood pressure management."
          }
        ]
      }
    ]
  },

  diabetes: {
    title: "Diabetes Mellitus",
    steps: [
      {
        title: "Recognizing Possible Low Blood Sugar",
        situation:
          "Daniel, age 45, has diabetes and uses insulin. " +
          "He is awake, able to swallow, and suddenly feels " +
          "shaky, sweaty, and hungry. His glucose meter is nearby.",
        choices: [
          {
            text: "Ignore the symptoms and continue working.",
            safe: false,
            feedback:
              "These symptoms may indicate hypoglycemia " +
              "and should be assessed promptly."
          },
          {
            text: "Check his blood glucose immediately.",
            safe: true,
            feedback:
              "Correct. When available, checking glucose " +
              "helps confirm suspected hypoglycemia. " +
              "Treatment should not be delayed if testing is unavailable."
          },
          {
            text: "Take extra insulin.",
            safe: false,
            feedback:
              "Extra insulin could make low blood sugar worse."
          }
        ]
      },
      {
        title: "A Low Glucose Reading",
        situation:
          "Daniel's glucose reading is 62 mg/dL. " +
          "He is still awake and can safely swallow.",
        choices: [
          {
            text: "Consume 15 grams of fast-acting carbohydrate and recheck glucose after 15 minutes.",
            safe: true,
            feedback:
              "Correct. For many conscious adults, the 15-15 " +
              "approach is used for glucose below 70 mg/dL. " +
              "Repeat treatment if still low and follow the " +
              "individualized diabetes plan."
          },
          {
            text: "Take another dose of insulin.",
            safe: false,
            feedback:
              "Insulin lowers glucose and may worsen hypoglycemia."
          },
          {
            text: "Go to sleep without treating the low glucose.",
            safe: false,
            feedback:
              "Untreated hypoglycemia can become dangerous."
          }
        ]
      },
      {
        title: "Preventing Another Episode",
        situation:
          "Daniel's glucose improves and he feels better. " +
          "He wants to reduce the chance of another episode.",
        choices: [
          {
            text: "Stop all diabetes medicines permanently.",
            safe: false,
            feedback:
              "Medication changes require professional guidance."
          },
          {
            text: "Review the episode, meals, activity, and medicines with his diabetes care team.",
            safe: true,
            feedback:
              "Correct. Reviewing possible causes with the " +
              "healthcare team can help prevent future episodes."
          },
          {
            text: "Ignore future symptoms if they feel similar.",
            safe: false,
            feedback:
              "Repeated symptoms should be assessed and treated promptly."
          }
        ]
      }
    ]
  },

  medication: {
    title: "Medication Safety",
    steps: [
      {
        title: "An Unclear Prescription Label",
        situation:
          "Anna receives a new prescription medicine. " +
          "She cannot clearly understand the dosing instructions.",
        choices: [
          {
            text: "Guess the dose based on previous medicines.",
            safe: false,
            feedback:
              "Guessing medication doses can cause errors."
          },
          {
            text: "Ask the pharmacist to explain the instructions.",
            safe: true,
            feedback:
              "Correct. Pharmacists can clarify medication " +
              "instructions before the medicine is taken."
          },
          {
            text: "Ask a friend to choose the dose.",
            safe: false,
            feedback:
              "A friend's advice is not a substitute for " +
              "professional medication instructions."
          }
        ]
      },
      {
        title: "A Possible Medicine Interaction",
        situation:
          "Anna also wants to take an herbal supplement " +
          "that she discovered online.",
        choices: [
          {
            text: "Take it because natural products are always safe.",
            safe: false,
            feedback:
              "Natural products can cause adverse effects " +
              "and medicine interactions."
          },
          {
            text: "Stop her prescribed medicine and use the supplement.",
            safe: false,
            feedback:
              "Unverified supplements should not replace " +
              "prescribed treatment."
          },
          {
            text: "Ask her pharmacist or prescriber about possible interactions.",
            safe: true,
            feedback:
              "Correct. A healthcare professional can " +
              "review possible interactions."
          }
        ]
      },
      {
        title: "Remembering Medication Instructions",
        situation:
          "Anna wants to avoid forgetting her medicine instructions.",
        choices: [
          {
            text: "Create a medication schedule based on her prescription.",
            safe: true,
            feedback:
              "Correct. A medication schedule can help " +
              "support adherence when it follows the prescription."
          },
          {
            text: "Take several doses together whenever she remembers.",
            safe: false,
            feedback:
              "Taking multiple doses together can be harmful. " +
              "Missed-dose instructions depend on the medicine."
          },
          {
            text: "Share her medicine with relatives who have similar symptoms.",
            safe: false,
            feedback:
              "Prescription medicines should not be shared."
          }
        ]
      }
    ]
  },

  literacy: {
    title: "Digital Health Literacy",
    steps: [
      {
        title: "A Viral Medical Claim",
        situation:
          "Paolo sees a social media advertisement claiming " +
          "that a herbal drink can completely cure diabetes.",
        choices: [
          {
            text: "Buy the product immediately.",
            safe: false,
            feedback:
              "Unverified medical claims can be misleading " +
              "and potentially harmful."
          },
          {
            text: "Verify the claim using reliable medical sources.",
            safe: true,
            feedback:
              "Correct. Checking trustworthy sources " +
              "helps identify misleading health claims."
          },
          {
            text: "Share the advertisement without checking it.",
            safe: false,
            feedback:
              "Sharing unverified claims can spread misinformation."
          }
        ]
      },
      {
        title: "Evaluating the Website",
        situation:
          "The advertisement links to a website with " +
          "testimonials but no clear author or scientific references.",
        choices: [
          {
            text: "Trust the website because it looks professional.",
            safe: false,
            feedback:
              "Professional design does not guarantee accuracy."
          },
          {
            text: "Believe the testimonials as scientific proof.",
            safe: false,
            feedback:
              "Testimonials alone do not establish medical effectiveness."
          },
          {
            text: "Check authorship, supporting evidence, and source credibility.",
            safe: true,
            feedback:
              "Correct. These checks help evaluate " +
              "online health information."
          }
        ]
      },
      {
        title: "Making an Informed Decision",
        situation:
          "Paolo discovers that the product's claims " +
          "are not supported by reliable evidence.",
        choices: [
          {
            text: "Avoid sharing the claim and consult a healthcare professional about treatment.",
            safe: true,
            feedback:
              "Correct. Verified information and professional " +
              "guidance support safer decisions."
          },
          {
            text: "Share the claim anyway because it is popular.",
            safe: false,
            feedback:
              "Popularity does not establish medical accuracy."
          },
          {
            text: "Replace prescribed treatment with the product.",
            safe: false,
            feedback:
              "Unverified products should not replace " +
              "evidence-based treatment."
          }
        ]
      }
    ]
  }
};


// 2. SIMULATOR GAME VARIABLES

let simCurrentTopic = null;
let simCurrentStep = 0;
let simPoints = 0;
let simAnswered = false;

// 3. FIND THE HTML ELEMENTS

const simSection = document.getElementById("simulatorSection");
const simHome = document.getElementById("simHome");
const simGame = document.getElementById("simGame");
const simResults = document.getElementById("simResults");
const simChoices = document.getElementById("simChoices");
const simNext = document.getElementById("simNext");

// 4. SHOW THE SIMULATOR HOME

function openSimulator() {
  // Hide the other features
  document.getElementById("communityInfo").hidden = true;
  document.getElementById("courses").hidden = true;
  document.querySelector(".stats-grid").hidden = true;
  document.querySelector(".welcome-banner").hidden = true;
  lessonPanel.hidden = true;
  mythFactSection.hidden = true;

  // Show the simulator
  simSection.hidden = false;
  simHome.hidden = false;
  simGame.hidden = true;
  simResults.hidden = true;

  simSection.scrollIntoView({ behavior: "smooth" });
}

// 5. START A SCENARIO

function startSimulation(topicId) {
  if (!simulatorCases[topicId]) return;

  simCurrentTopic = topicId;
  simCurrentStep = 0;
  simPoints = 0;

  simHome.hidden = true;
  simGame.hidden = false;
  simResults.hidden = true;

  document.getElementById("simTopicName").textContent =
    simulatorCases[topicId].title;

  showSimulationStep();
}

// 6. DISPLAY THE CURRENT DECISION

function showSimulationStep() {
  const scenario = simulatorCases[simCurrentTopic];
  const step = scenario.steps[simCurrentStep];
  const total = scenario.steps.length;

  simAnswered = false;

  document.getElementById("simCaseTitle").textContent =
    step.title;

  document.getElementById("simSituation").textContent =
    step.situation;

  document.getElementById("simStepLabel").textContent =
    `Decision ${simCurrentStep + 1} of ${total}`;

  document.getElementById("simScore").textContent =
    `${simPoints} / ${total * 10} points`;

  const percent = Math.round(
    (simCurrentStep / total) * 100
  );

  document.getElementById("simPercent").textContent =
    `${percent}%`;

  document.getElementById("simProgressFill").style.width =
    `${percent}%`;

  // Remove the previous answer buttons
  simChoices.innerHTML = "";

  // Create the new answer buttons
  step.choices.forEach((choice, index) => {
    const button = document.createElement("button");

    button.className = "sim-choice";
    button.textContent =
      `${String.fromCharCode(65 + index)}. ${choice.text}`;

    button.addEventListener("click", () => {
      selectSimulationChoice(index);
    });

    simChoices.appendChild(button);
  });

  document.getElementById("simFeedback").hidden = true;
  simNext.hidden = true;

  simNext.textContent =
    simCurrentStep === total - 1
      ? "View Results →"
      : "Continue →";
}

// 7. CHECK THE SELECTED DECISION

function selectSimulationChoice(choiceIndex) {
  if (simAnswered) return;

  simAnswered = true;

  const step =
    simulatorCases[simCurrentTopic].steps[simCurrentStep];

  const choice = step.choices[choiceIndex];

  if (choice.safe) {
    simPoints += 10;
  }

  // Highlight the selected answer
  const buttons = simChoices.querySelectorAll(".sim-choice");

  buttons.forEach((button, index) => {
    button.disabled = true;

    if (index === choiceIndex) {
      button.classList.add("selected");
    }
  });

  // Display feedback
  const feedback = document.getElementById("simFeedback");

  feedback.hidden = false;
  feedback.className = choice.safe
    ? "sim-feedback safe"
    : "sim-feedback unsafe";

  document.getElementById("simFeedbackTitle").textContent =
    choice.safe
      ? "Good Decision! +10 Points"
      : "Let's Review This Decision";

  document.getElementById("simFeedbackText").textContent =
    choice.feedback;

  document.getElementById("simScore").textContent =
    `${simPoints} / 30 points`;

  simNext.hidden = false;
}

// 8. CONTINUE TO THE NEXT DECISION

function nextSimulationStep() {
  if (!simAnswered) return;

  const total =
    simulatorCases[simCurrentTopic].steps.length;

  if (simCurrentStep < total - 1) {
    simCurrentStep++;
    showSimulationStep();
  } else {
    showSimulationResults();
  }
}

// 9. DISPLAY THE RESULTS

function showSimulationResults() {
  simGame.hidden = true;
  simResults.hidden = false;

  const total =
    simulatorCases[simCurrentTopic].steps.length;

  const maximum = total * 10;
  const percentage = Math.round(
    (simPoints / maximum) * 100
  );

  document.getElementById("simFinalScore").textContent =
    `${simPoints} / ${maximum} (${percentage}%)`;

  let message;

  if (percentage === 100) {
    message =
      "Excellent! You selected the preferred response in every situation.";
  } else if (percentage >= 60) {
    message =
      "Good effort! Review the feedback to strengthen your decisions.";
  } else {
    message =
      "Keep learning! Review the health lessons and try again.";
  }

  document.getElementById("simResultMessage").textContent =
    message;

  document.getElementById("simProgressFill").style.width =
    "100%";

  simResults.scrollIntoView({ behavior: "smooth" });
}

// 10. CONNECT THE BUTTONS

document.querySelectorAll(".sim-topic-card").forEach(button => {
  button.addEventListener("click", () => {
    startSimulation(button.dataset.scenario);
  });
});

simNext.addEventListener("click", nextSimulationStep);

document.getElementById("simReplay")
  .addEventListener("click", () => {
    startSimulation(simCurrentTopic);
  });

document.getElementById("simChoose")
  .addEventListener("click", openSimulator);

document.getElementById("simBack")
  .addEventListener("click", () => {
    restoreDashboard();
  });


// =========================================
// REVISION 02 - LANGUAGE SWITCHING
// =========================================

function changeLearningLanguage(language) {

  if (language !== "en" && language !== "fil") return;

  currentLanguage = language;

  topics = language === "fil"
    ? filipinoTopics
    : englishTopics;

  const englishButton =
    document.getElementById("englishLanguage");

  const filipinoButton =
    document.getElementById("filipinoLanguage");

  englishButton.classList.toggle(
    "active",
    language === "en"
  );

  filipinoButton.classList.toggle(
    "active",
    language === "fil"
  );

  englishButton.setAttribute(
    "aria-pressed",
    language === "en"
  );

  filipinoButton.setAttribute(
    "aria-pressed",
    language === "fil"
  );

  lessonPanel.lang = language;

  // Update the open learning module

  if (currentTopic && !lessonPanel.hidden) {

    lessonTitle.textContent =
      topics[currentTopic].title;

    lessonDescription.textContent =
      topics[currentTopic].description;

    showLesson();

  }
}


// CONNECT LANGUAGE BUTTONS

document.getElementById("englishLanguage")
  .addEventListener("click", () => {
    changeLearningLanguage("en");
  });

document.getElementById("filipinoLanguage")
  .addEventListener("click", () => {
    changeLearningLanguage("fil");
  });


// =========================================
// DISPLAY CREDIBLE REFERENCES
// =========================================

function showModuleReferences() {

  const container =
    document.getElementById("referenceLinks");

  const references =
    moduleReferences[currentTopic] || [];

  container.innerHTML = "";

  references.forEach(reference => {

    const link = document.createElement("a");

    link.className = "reference-link";
    link.href = reference.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    const organization =
      document.createElement("strong");

    organization.textContent =
      reference.organization;

    const title =
      document.createElement("span");

    title.textContent =
      reference.title + " ↗";

    link.appendChild(organization);
    link.appendChild(title);

    container.appendChild(link);

  });

}


// =========================================
// TRANSLATE LEARNING INTERFACE
// =========================================

function updateLearningLabels() {

  const isFilipino = currentLanguage === "fil";

  document.querySelector(".module-header .eyebrow").textContent =
  isFilipino
    ? "MEDUCATE - ARALING PANGKALUSUGAN"
    : "MEDUCATE LEARNING MODULE";

  const topic = topics[currentTopic];

  const total = topic.lessons.length + 1;

  const isQuestion =
    currentLesson === topic.lessons.length;

  document.getElementById("backButton").textContent =
    isFilipino
      ? "← Bumalik sa mga Paksa"
      : "← Back to Health Topics";

  document.querySelector(".lesson-sidebar h3").textContent =
    isFilipino
      ? "Mga Nilalaman"
      : "Module Contents";

  document.getElementById("lessonCounter").textContent =
    isFilipino
      ? `Hakbang ${currentLesson + 1} sa ${total}`
      : `Step ${currentLesson + 1} of ${total}`;

  previousButton.textContent =
    isFilipino
      ? "← Nakaraan"
      : "← Previous";

  nextButton.textContent = isQuestion
    ? (
        isFilipino
          ? "Tapusin ang Aralin ✓"
          : "Finish Module ✓"
      )
    : (
        isFilipino
          ? "Susunod na Aralin →"
          : "Next Lesson →"
      );

  document.getElementById("checkAnswerButton").textContent =
    isFilipino
      ? "Suriin ang Sagot"
      : "Check Answer";

  document.querySelector(".knowledge-check h3").textContent =
    isFilipino
      ? "Pagsusuri ng Kaalaman"
      : "Quick Knowledge Check";

  document.getElementById("referenceTitle").textContent =
    isFilipino
      ? "Mapagkakatiwalaang Sanggunian"
      : "Credible Health Sources";

  document.getElementById("referenceDescription").textContent =
    isFilipino
      ? "Magbasa pa mula sa mga mapagkakatiwalaang organisasyon."
      : "Learn more from trusted health organizations.";

  document.getElementById("lessonBadge").textContent =
    isQuestion
      ? (
          isFilipino
            ? "PAGSUSURI NG KAALAMAN"
            : "KNOWLEDGE CHECK"
        )
      : (
          isFilipino
            ? `ARALIN ${currentLesson + 1}`
            : `LESSON ${currentLesson + 1}`
        );

  const tipHeading =
    document.querySelector("#contentBody .health-tip strong");

  if (tipHeading) {
    tipHeading.textContent =
      isFilipino
        ? "Payo sa Kalusugan"
        : "Health Tip";
  }

  if (isQuestion) {

    contentTitle.textContent =
      isFilipino
        ? "Subukin ang Iyong Kaalaman"
        : "Test Your Knowledge";

  }

}

