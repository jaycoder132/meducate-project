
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

// Remove old persistent learning data.

try {
  localStorage.removeItem(storageKey);
} catch (error) {
  console.warn("Unable to remove legacy progress data.");
}

// Retrieve temporary learning progress.

try {

  const saved = JSON.parse(
    sessionStorage.getItem(storageKey)
  );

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

    sessionStorage.setItem(
      storageKey,
      JSON.stringify(completed)
    );

  }

  updateProgress();

  document.getElementById("lessonProgressBar")
    .style.width = "100%";

  document.getElementById("lessonPercentage")
    .textContent = "100%";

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
// MEDUCATE 2.0 - REVISION 04
// BRANCHING SIMULATOR ENGINE
// ======================================

let simLanguage = "en";
let simCurrentTopic = null;
let simCurrentNode = "start";
let simPoints = 0;
let simAnswered = false;
let simSelected = null;
let simHistory = [];

const simSection = document.getElementById("simulatorSection");
const simHome = document.getElementById("simHome");
const simGame = document.getElementById("simGame");
const simResults = document.getElementById("simResults");
const simChoices = document.getElementById("simChoices");
const simNext = document.getElementById("simNext");


// 1. TRANSLATION HELPERS

function simTranslate(en, fil) {
  return simLanguage === "fil" ? fil : en;
}

function simRead(value) {
  return value[simLanguage];
}

function simSet(id, value) {
  document.getElementById(id).textContent = value;
}


// 2. TRANSLATE INTERFACE LABELS

function updateSimulatorLabels() {

  const labels = {

    simBack: [
      "← Back to Dashboard",
      "← Bumalik sa Dashboard"
    ],

    simHeading: [
      "Real Life Health Decision Simulator",
      "Pagsasanay sa mga Desisyong Pangkalusugan"
    ],

    simDescription: [
      "Practice making informed health decisions through fictional patient scenarios.",
      "Magsanay sa paggawa ng wastong desisyong pangkalusugan gamit ang mga halimbawang sitwasyon."
    ],

    simWelcome: [
      "Every Decision Matters",
      "Mahalaga ang Bawat Desisyon"
    ],

    simIntro: [
      "Explore realistic situations and discover how your decisions influence what happens next.",
      "Suriin ang mga sitwasyon at alamin kung paano nakaaapekto ang iyong desisyon sa susunod na pangyayari."
    ],

    simNotice: [
      "All patient profiles and situations are fictional and created for educational purposes.",
      "Ang lahat ng pasyente at sitwasyon ay gawa-gawa para sa layuning pang-edukasyon."
    ],

    simChooseHeading: [
      "Choose a Patient Scenario",
      "Pumili ng Sitwasyon"
    ],

    simCurrentLabel: [
      "CURRENT SCENARIO",
      "KASALUKUYANG SITWASYON"
    ],

    simFictionalLabel: [
      "Fictional patient",
      "Halimbawang pasyente"
    ],

    simSituationLabel: [
      "CURRENT SITUATION",
      "KASALUKUYANG PANGYAYARI"
    ],

    simDecisionLabel: [
      "YOUR DECISION",
      "IYONG DESISYON"
    ],

    simQuestion: [
      "What would you do?",
      "Ano ang iyong gagawin?"
    ],

    simInstruction: [
      "Read the situation carefully and select the most appropriate action.",
      "Basahing mabuti ang sitwasyon at piliin ang pinakaangkop na gagawin."
    ],

    simConsequenceLabel: [
      "What Happens Next?",
      "Ano ang Susunod na Mangyayari?"
    ],

    simLessonLabel: [
      "Key Learning Point",
      "Mahalagang Aral"
    ],

    simSourceLabel: [
      "Credible Reference",
      "Mapagkakatiwalaang Sanggunian"
    ],

    simResultTitle: [
      "Scenario Completed!",
      "Natapos Mo ang Sitwasyon!"
    ],

    simResultDescription: [
      "You have completed your health decision journey.",
      "Natapos mo ang pagsasanay sa paggawa ng desisyong pangkalusugan."
    ],

    simCorrectLabel: [
      "Appropriate Decisions",
      "Mga Wastong Desisyon"
    ],

    simReviewLabel: [
      "Decisions to Review",
      "Mga Desisyong Dapat Balikan"
    ],

    simReplay: [
      "Try Again ↻",
      "Subukan Muli ↻"
    ],

    simChoose: [
      "Choose Another Scenario",
      "Pumili ng Ibang Sitwasyon"
    ]

  };

  Object.entries(labels).forEach(([id, text]) => {
    simSet(id, simTranslate(text[0], text[1]));
  });

  ["simEnglish", "simFilipino"].forEach(id => {

    const button = document.getElementById(id);

    const active = id === "simEnglish"
      ? simLanguage === "en"
      : simLanguage === "fil";

    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active);

  });

  simSection.lang = simLanguage;

}


// 3. CREATE SCENARIO SELECTION CARDS

function renderSimulatorHome() {

  const grid = document.getElementById("simTopicGrid");

  grid.innerHTML = "";

  Object.entries(simulatorCases).forEach(([id, scenario]) => {

    const button = document.createElement("button");

    button.className = "sim-topic-card";
    button.type = "button";

    const image = document.createElement("img");

    image.src = scenario.image;
    image.alt = "";
    image.className = "sim-topic-photo";

    image.onerror = () => {
      image.hidden = true;
    };

    const body = document.createElement("div");
    body.className = "sim-topic-body";

    const title = document.createElement("strong");
    title.textContent = simRead(scenario.title);

    const patient = document.createElement("small");

    patient.textContent = simTranslate(
      `${scenario.name}, ${scenario.age} years old`,
      `${scenario.name}, ${scenario.age} taong gulang`
    );

    const description = document.createElement("p");
    description.textContent = simRead(scenario.description);

    const start = document.createElement("span");

    start.className = "sim-start-label";

    start.textContent = simTranslate(
      "Start Scenario →",
      "Simulan ang Sitwasyon →"
    );

    body.append(title, patient, description, start);

    button.append(image, body);

    button.addEventListener("click", () => {
      startSimulation(id);
    });

    grid.appendChild(button);

  });

}


// 4. OPEN SIMULATOR HOME

function openSimulator() {

  document.getElementById("courses").hidden = true;
  document.getElementById("communityInfo").hidden = true;

  document.querySelector(".stats-grid").hidden = true;
  document.querySelector(".welcome-banner").hidden = true;

  lessonPanel.hidden = true;
  mythFactSection.hidden = true;

  simSection.hidden = false;
  simHome.hidden = false;
  simGame.hidden = true;
  simResults.hidden = true;

  simLanguage = currentLanguage;

  updateSimulatorLabels();
  renderSimulatorHome();

  simSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

}


// 5. START A NEW SCENARIO

function startSimulation(topicId) {

  if (!simulatorCases[topicId]) return;

  simCurrentTopic = topicId;
  simCurrentNode = "start";

  simPoints = 0;
  simHistory = [];
  simAnswered = false;
  simSelected = null;

  simHome.hidden = true;
  simGame.hidden = false;
  simResults.hidden = true;

  renderSimulation();

  simSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

}


// 6. DISPLAY THE CURRENT SITUATION

function renderSimulation() {

  const scenario = simulatorCases[simCurrentTopic];

  const node = scenario.nodes[simCurrentNode];

  simSet("simTopicName", simRead(scenario.title));

  simSet("simPatientName", simTranslate(
    `${scenario.name}, ${scenario.age} years old`,
    `${scenario.name}, ${scenario.age} taong gulang`
  ));

  simSet("simPatientAvatar", scenario.name.charAt(0));

  simSet("simCaseTitle", simRead(node.title));
  simSet("simSituation", simRead(node.situation));

  simSet("simScore", simTranslate(
    `${simPoints} / 30 points`,
    `${simPoints} / 30 puntos`
  ));

  const decisionNumber = Math.min(
    3,
    simHistory.length + (simAnswered ? 0 : 1)
  );

  simSet("simStepLabel", simTranslate(
    `Decision ${decisionNumber} of 3`,
    `Desisyon ${decisionNumber} sa 3`
  ));

  const percent = Math.round(
    simHistory.length / 3 * 100
  );

  simSet("simPercent", percent + "%");

  document.getElementById("simProgressFill")
    .style.width = percent + "%";


  // Display the illustrative photograph.

  const image = document.getElementById("simPatientImage");

  image.hidden = false;

  image.onerror = () => {
    image.hidden = true;
  };

  image.src = scenario.image;


  // Create decision buttons.

  simChoices.innerHTML = "";

  node.choices.forEach((choice, index) => {

    const button = document.createElement("button");

    button.type = "button";
    button.className = "sim-choice";
    button.disabled = simAnswered;

    const letter = document.createElement("span");

    letter.className = "sim-choice-letter";
    letter.textContent = String.fromCharCode(65 + index);

    const text = document.createElement("span");
    text.textContent = simRead(choice.text);

    button.append(letter, text);

    if (simAnswered && simSelected === index) {

      button.classList.add(
        choice.safe ? "safe-choice" : "unsafe-choice"
      );

    }

    if (simAnswered && choice.safe) {
      button.classList.add("safe-choice");
    }

    button.addEventListener("click", () => {
      selectSimulationChoice(index);
    });

    simChoices.appendChild(button);

  });

  document.getElementById("simFeedback").hidden =
    !simAnswered;

  simNext.hidden = !simAnswered;

  if (simAnswered) {
    showSimulatorFeedback();
  }

}


// 7. PROCESS THE USER'S DECISION

function selectSimulationChoice(index) {

  if (simAnswered) return;

  const scenario = simulatorCases[simCurrentTopic];

  const node = scenario.nodes[simCurrentNode];

  const choice = node.choices[index];

  if (!choice) return;

  simAnswered = true;
  simSelected = index;

  if (choice.safe) {
    simPoints += 10;
  }

  simHistory.push({
    nodeId: simCurrentNode,
    choiceIndex: index,
    safe: choice.safe
  });

  renderSimulation();

  document.getElementById("simFeedback")
    .scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });

}


// 8. DISPLAY EDUCATIONAL FEEDBACK

function showSimulatorFeedback() {

  const scenario = simulatorCases[simCurrentTopic];

  const node = scenario.nodes[simCurrentNode];

  const choice = node.choices[simSelected];

  const feedback = document.getElementById("simFeedback");

  feedback.hidden = false;

  feedback.className = choice.safe
    ? "sim-feedback safe"
    : "sim-feedback unsafe";

  simSet("simFeedbackTitle", choice.safe
    ? simTranslate(
        "Appropriate Decision! +10 Points",
        "Wastong Desisyon! +10 Puntos"
      )
    : simTranslate(
        "Let's Review This Decision",
        "Balikan Natin ang Desisyong Ito"
      )
  );

  simSet("simFeedbackText", simRead(choice.feedback));

  simSet("simLearningPoint", simRead(node.lesson));


  // Explain the next branch.

  if (choice.next === "end") {

    simSet("simConsequence", simTranslate(
      "Your scenario is complete. Review your decisions in the learning summary.",
      "Natapos na ang sitwasyon. Balikan ang iyong mga desisyon sa buod ng aralin."
    ));

  } else {

    const nextNode = scenario.nodes[choice.next];

    simSet("simConsequence", simTranslate(
      "Your next learning situation: ",
      "Ang susunod mong sitwasyon: "
    ) + simRead(nextNode.title));

  }


  // Display the supporting reference.

  const source = simulatorSources[node.source];

  const sourceLink = document.getElementById("simSourceLink");

  sourceLink.href = source.url;
  sourceLink.textContent = source.name + " ↗";


  simNext.textContent = choice.next === "end"
    ? simTranslate(
        "View Results →",
        "Tingnan ang Resulta →"
      )
    : simTranslate(
        "Continue Scenario →",
        "Magpatuloy →"
      );

}


// 9. FOLLOW THE SELECTED BRANCH

function nextSimulationStep() {

  if (!simAnswered) return;

  const scenario = simulatorCases[simCurrentTopic];

  const node = scenario.nodes[simCurrentNode];

  const choice = node.choices[simSelected];

  if (choice.next === "end") {

    showSimulationResults();

    return;

  }

  // This is the actual branching logic.

  simCurrentNode = choice.next;

  simAnswered = false;
  simSelected = null;

  renderSimulation();

  simGame.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

}


// 10. SHOW THE FINAL RESULTS

function showSimulationResults() {

  simGame.hidden = true;
  simResults.hidden = false;

  const correct = simHistory.filter(item => item.safe).length;

  const incorrect = simHistory.length - correct;

  const percentage = Math.round(
    simPoints / 30 * 100
  );

  simSet(
    "simFinalScore",
    `${simPoints} / 30 (${percentage}%)`
  );

  simSet("simCorrectCount", correct);
  simSet("simReviewCount", incorrect);

  let message;

  if (percentage === 100) {

    message = simTranslate(
      "Excellent! You selected appropriate decisions throughout the scenario.",
      "Mahusay! Wasto ang lahat ng iyong desisyon."
    );

  } else if (percentage >= 60) {

    message = simTranslate(
      "Good effort! Review your decisions to strengthen your health knowledge.",
      "Magaling! Balikan ang iyong mga desisyon upang mapalawak ang kaalaman."
    );

  } else {

    message = simTranslate(
      "Keep learning and try another decision path.",
      "Patuloy na matuto at subukan ang ibang landas ng desisyon."
    );

  }

  simSet("simResultMessage", message);

  renderSimulationReview();

  simResults.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

}


// 11. CREATE PERSONALIZED DECISION REVIEW

function renderSimulationReview() {

  const scenario = simulatorCases[simCurrentTopic];

  const review = document.getElementById("simDecisionReview");

  review.innerHTML = "";

  const heading = document.createElement("h3");

  heading.textContent = simTranslate(
    "Your Decision Review",
    "Balikan ang Iyong mga Desisyon"
  );

  review.appendChild(heading);

  simHistory.forEach((item, index) => {

    const node = scenario.nodes[item.nodeId];

    const choice = node.choices[item.choiceIndex];

    const card = document.createElement("div");

    card.className = item.safe
      ? "sim-review-card safe-review"
      : "sim-review-card unsafe-review";

    const title = document.createElement("h4");

    title.textContent =
      `${index + 1}. ${simRead(node.title)}`;

    const selected = document.createElement("p");

    selected.textContent = simTranslate(
      "Your decision: ",
      "Iyong desisyon: "
    ) + simRead(choice.text);

    const explanation = document.createElement("p");

    explanation.textContent = simRead(choice.feedback);

    const lesson = document.createElement("p");

    lesson.textContent = simTranslate(
      "Key learning point: ",
      "Mahalagang aral: "
    ) + simRead(node.lesson);

    card.append(title, selected, explanation, lesson);

    if (!item.safe) {

      const preferred = node.choices.find(c => c.safe);

      const correction = document.createElement("p");

      correction.className = "sim-review-correction";

      correction.textContent = simTranslate(
        "Preferred decision: ",
        "Mas wastong desisyon: "
      ) + simRead(preferred.text);

      card.appendChild(correction);

    }

    review.appendChild(card);

  });

}


// 12. CHANGE LANGUAGE WITHOUT RESETTING

function changeSimulatorLanguage(language) {

  if (language !== "en" && language !== "fil") return;

  simLanguage = language;

  updateSimulatorLabels();

  if (!simHome.hidden) {
    renderSimulatorHome();
  }

  if (!simGame.hidden) {
    renderSimulation();
  }

  if (!simResults.hidden) {
    showSimulationResults();
  }

}


// 13. CONNECT BUTTONS

document.getElementById("simEnglish")
  .addEventListener("click", () => {
    changeSimulatorLanguage("en");
  });

document.getElementById("simFilipino")
  .addEventListener("click", () => {
    changeSimulatorLanguage("fil");
  });

simNext.addEventListener("click", nextSimulationStep);

document.getElementById("simReplay")
  .addEventListener("click", () => {
    startSimulation(simCurrentTopic);
  });

document.getElementById("simChoose")
  .addEventListener("click", () => {

    simGame.hidden = true;
    simResults.hidden = true;
    simHome.hidden = false;

    renderSimulatorHome();

    simSection.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  });

document.getElementById("simBack")
  .addEventListener("click", restoreDashboard);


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


// ======================================
// MEDUCATE 2.0 - REVISION 05
// PRIVACY AND DATA MANAGEMENT
// ======================================

const privacyDialog =
  document.getElementById("privacyDialog");

let privacyLanguage = "en";


// 1. OPEN PRIVACY INFORMATION

function openPrivacyDialog() {

  privacyLanguage = currentLanguage;

  updatePrivacyLanguage();

  if (!privacyDialog.open) {
    privacyDialog.showModal();
  }

}


// 2. CLOSE PRIVACY INFORMATION

function closePrivacyDialog() {

  if (privacyDialog.open) {
    privacyDialog.close();
  }

}


// 3. CLEAR MEDUCATE LEARNING PROGRESS

function clearMeducateProgress() {

  const message = privacyLanguage === "fil"
    ? "Sigurado ka bang nais mong burahin ang iyong learning progress? Hindi na ito maibabalik."
    : "Are you sure you want to clear your learning progress? This cannot be undone.";

  const confirmed = window.confirm(message);

  if (!confirmed) return;

  try {

    // Remove current session progress.
    sessionStorage.removeItem(storageKey);

    // Remove any remaining legacy progress.
    localStorage.removeItem(storageKey);

  } catch (error) {

    alert(
      privacyLanguage === "fil"
        ? "Hindi makumpirmang nabura ang progress. Pakisubukan muli."
        : "Unable to confirm that progress was cleared. Please try again."
    );

    return;

  }

  // Reload the website to reset temporary variables.
  window.location.reload();

}


// 4. TRANSLATE PRIVACY INFORMATION

function updatePrivacyLanguage() {

  const isFilipino = privacyLanguage === "fil";

  const labels = {

    privacyTitle: [
      "Privacy & Safety",
      "Privacy at Kaligtasan"
    ],

    privacySubtitle: [
      "Your learning experience, your privacy.",
      "Ang iyong pag-aaral, ang iyong privacy."
    ],

    privacyIntroduction: [
      "Meducate is an educational prototype developed for adults with hypertension in Barangay CAA, Las Piñas City.",
      "Ang Meducate ay isang halimbawang website na pang-edukasyon para sa mga adult na may altapresyon sa Barangay CAA, Las Piñas City."
    ],

    privacyAnonymousTitle: [
      "Anonymous Learning",
      "Pag-aaral Nang Hindi Nagbibigay ng Personal na Impormasyon"
    ],

    privacyAnonymousText: [
      "Meducate does not require account registration, names, contact numbers, personal addresses, or medical records.",
      "Hindi kailangan ng account, pangalan, contact number, personal na address, o medical record upang magamit ang Meducate."
    ],

    privacyStorageTitle: [
      "Temporary Progress Storage",
      "Pansamantalang pag save ng Progress"
    ],

    privacyStorageText: [
      "Completed learning topics are temporarily stored in your browser using session storage. Progress normally expires when the tab session ends. Some browsers may restore previous sessions.",
      "Pansamantalang sine-save sa browser ang mga natapos na aralin. Karaniwang nawawala ito kapag natapos ang browser tab session, ngunit maaaring maibalik ng ilang browser ang dating session."
    ],

    privacyDatabaseTitle: [
      "No Meducate Database",
      "Walang Meducate Database"
    ],

    privacyDatabaseText: [
      "Learning progress and activity answers are not submitted to a Meducate database. Challenge and simulator answers are kept temporarily during the activity.",
      "Hindi ipinapadala sa database ng Meducate ang learning progress at mga sagot. Pansamantala lamang na ginagamit ang mga sagot habang ginagawa ang aktibidad."
    ],

    privacyExternalTitle: [
      "External Websites",
      "Mga Panlabas na Website"
    ],

    privacyExternalText: [
      "Meducate contains links to external health resources. These websites and our hosting provider may process technical information according to their own privacy policies.",
      "May mga link ang Meducate patungo sa ibang health website. Maaaring gumamit ang mga website na ito at ang hosting provider ng teknikal na impormasyon ayon sa kani-kanilang privacy policy."
    ],

    privacySafetyTitle: [
      "Educational Safety",
      "Kaligtasan sa Pag-aaral"
    ],

    privacySafetyText: [
      "Meducate provides general health education. It does not diagnose medical conditions, prescribe medication, or replace professional medical advice.",
      "Ang Meducate ay nagbibigay ng pangkalahatang kaalaman tungkol sa kalusugan. Hindi ito nagbibigay ng diagnosis, nagrereseta ng gamot, o pumapalit sa payo ng doktor."
    ],

    privacyEmergencyText: [
      "For medical emergencies, seek immediate professional medical assistance. Do not delay treatment while using this website.",
      "Kung may emergency, humingi agad ng tulong medikal. Huwag ipagpaliban ang pagpapagamot dahil sa paggamit ng website."
    ],

    privacyManageTitle: [
      "Manage Your Learning Data",
      "Pamahalaan ang Iyong Learning Data"
    ],

    privacyManageText: [
      "You may clear your saved learning progress and current learning activities at any time.",
      "Maaari mong burahin anumang oras ang iyong na-save na progress at kasalukuyang learning activities."
    ],

    clearProgressButton: [
      "Clear Learning Progress",
      "Burahin ang Learning Progress"
    ],

    privacyResetNotice: [
      "Resetting progress will reload the website and cannot be undone.",
      "Magre-reload ang website kapag binura ang progress. Hindi na ito maibabalik."
    ],

    privacyDoneButton: [
      "Done",
      "Tapos Na"
    ]

  };

  Object.entries(labels).forEach(([id, text]) => {

    document.getElementById(id).textContent =
      isFilipino ? text[1] : text[0];

  });

  const englishButton =
    document.getElementById("privacyEnglish");

  const filipinoButton =
    document.getElementById("privacyFilipino");

  englishButton.classList.toggle(
    "active",
    !isFilipino
  );

  filipinoButton.classList.toggle(
    "active",
    isFilipino
  );

  englishButton.setAttribute(
    "aria-pressed",
    !isFilipino
  );

  filipinoButton.setAttribute(
    "aria-pressed",
    isFilipino
  );

  privacyDialog.lang = privacyLanguage;

  document.getElementById("closePrivacyButton")
    .setAttribute(
      "aria-label",
      isFilipino
        ? "Isara ang privacy information"
        : "Close privacy information"
    );

}



  // 5. CONNECT PRIVACY BUTTONS

  document.getElementById("openPrivacyButton")
    ?.addEventListener("click", openPrivacyDialog);

  document.getElementById("footerPrivacyButton")
    ?.addEventListener("click", openPrivacyDialog);

  document.getElementById("closePrivacyButton")
    .addEventListener("click", closePrivacyDialog);

  document.getElementById("privacyDoneButton")
    ?.addEventListener("click", closePrivacyDialog);

  document.getElementById("clearProgressButton")
    ?.addEventListener("click", clearMeducateProgress);

  document.getElementById("privacyEnglish")
    ?.addEventListener("click", () => {

      privacyLanguage = "en";
      updatePrivacyLanguage();

    });

  document.getElementById("privacyFilipino")
    ?.addEventListener("click", () => {

      privacyLanguage = "fil";
      updatePrivacyLanguage();

    });

