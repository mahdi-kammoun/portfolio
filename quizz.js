const questions = [
    {
        category: "Gaming",
        question: "Quel jeu consiste à construire avec des blocs dans un monde ouvert ?",
        choices: ["Minecraft", "FIFA", "Tetris"],
        answer: 0
    },
    {
        category: "Gaming",
        question: "Quel personnage est la mascotte de Nintendo dans la série Super Mario ?",
        choices: ["Sonic", "Mario", "Pikachu"],
        answer: 1
    },
    {
        category: "Gaming",
        question: "Quelle entreprise fabrique la console PlayStation ?",
        choices: ["Microsoft", "Nintendo", "Sony"],
        answer: 2
    },
    {
        category: "Gaming",
        question: "Dans quel jeu célèbre aligne-t-on des blocs qui tombent ?",
        choices: ["Tetris", "Minecraft", "Rocket League"],
        answer: 0
    },
    {
        category: "Gaming",
        question: "Quel jeu met en scène des courses de kart avec Mario et ses amis ?",
        choices: ["Gran Turismo", "Mario Kart", "The Sims"],
        answer: 1
    },
    {
        category: "Football",
        question: "Combien de joueurs une équipe de football aligne-t-elle sur le terrain au début d’un match ?",
        choices: ["9", "10", "11"],
        answer: 2
    },
    {
        category: "Football",
        question: "Quel pays a remporté la Coupe du monde de football 2018 ?",
        choices: ["La France", "Le Brésil", "L’Allemagne"],
        answer: 0
    },
    {
        category: "Football",
        question: "Quel joueur est surnommé « La Pulga » ?",
        choices: ["Cristiano Ronaldo", "Lionel Messi", "Kylian Mbappé"],
        answer: 1
    },
    {
        category: "Football",
        question: "Quelle partie du corps un joueur de champ ne peut-il pas utiliser pour toucher le ballon ?",
        choices: ["La tête", "Le pied", "La main"],
        answer: 2
    },
    {
        category: "Football",
        question: "Quelle organisation organise la Coupe du monde de football ?",
        choices: ["La FIFA", "L’UEFA", "La NBA"],
        answer: 0
    },
    {
        category: "Capitales",
        question: "Quelle est la capitale de l’Italie ?",
        choices: ["Milan", "Rome", "Venise"],
        answer: 1
    },
    {
        category: "Capitales",
        question: "Quelle est la capitale du Japon ?",
        choices: ["Kyoto", "Osaka", "Tokyo"],
        answer: 2
    },
    {
        category: "Capitales",
        question: "Quelle est la capitale du Canada ?",
        choices: ["Ottawa", "Toronto", "Vancouver"],
        answer: 0
    },
    {
        category: "Capitales",
        question: "Quelle est la capitale de l’Australie ?",
        choices: ["Sydney", "Canberra", "Melbourne"],
        answer: 1
    },
    {
        category: "Capitales",
        question: "Quelle est la capitale du Maroc ?",
        choices: ["Casablanca", "Marrakech", "Rabat"],
        answer: 2
    }
];

const questionList = document.getElementById("question-list");
const quizForm = document.getElementById("quiz-form");
const quizMessage = document.getElementById("quiz-message");
const quizResult = document.getElementById("quiz-result");
const restartButton = document.getElementById("restart-button");

questions.forEach((item, questionIndex) => {
    const card = document.createElement("fieldset");
    card.className = "question-card";
    card.dataset.answer = item.answer;

    const title = document.createElement("legend");
    title.textContent = `${questionIndex + 1}. ${item.question}`;
    card.appendChild(title);

    const category = document.createElement("p");
    category.className = "question-category";
    category.textContent = item.category;
    card.appendChild(category);

    item.choices.forEach((choice, choiceIndex) => {
        const label = document.createElement("label");
        label.className = "answer-option";

        const input = document.createElement("input");
        input.type = "radio";
        input.name = `question-${questionIndex}`;
        input.value = choiceIndex;

        const text = document.createElement("span");
        text.textContent = choice;

        label.append(input, text);
        card.appendChild(label);
    });

    questionList.appendChild(card);
});

quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const cards = questionList.querySelectorAll(".question-card");
    const unanswered = Array.from(cards).find((card, index) => {
        return !quizForm.querySelector(`input[name="question-${index}"]:checked`);
    });

    if (unanswered) {
        quizMessage.textContent = "Réponds à toutes les questions avant de valider.";
        unanswered.querySelector("input").focus();
        return;
    }

    quizMessage.textContent = "";
    let score = 0;

    cards.forEach((card, questionIndex) => {
        const correctAnswer = Number(card.dataset.answer);
        const selectedAnswer = Number(
            quizForm.querySelector(`input[name="question-${questionIndex}"]:checked`).value
        );

        if (selectedAnswer === correctAnswer) {
            score += 1;
        }

        card.querySelectorAll(".answer-option").forEach((label, choiceIndex) => {
            if (choiceIndex === correctAnswer) {
                label.classList.add("is-correct");
            } else if (choiceIndex === selectedAnswer) {
                label.classList.add("is-wrong");
            }
        });
    });

    quizResult.textContent = `Ton score : ${score} / ${questions.length}`;
    quizResult.hidden = false;
    restartButton.hidden = false;
    quizForm.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = true;
    });
});

restartButton.addEventListener("click", () => {
    quizForm.reset();
    quizForm.querySelectorAll(".answer-option").forEach((label) => {
        label.classList.remove("is-correct", "is-wrong");
    });
    quizForm.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = false;
    });
    quizMessage.textContent = "";
    quizResult.textContent = "";
    quizResult.hidden = true;
    restartButton.hidden = true;
});