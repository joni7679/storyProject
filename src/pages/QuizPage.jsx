import { useEffect, useState } from "react";

const OPTION_POOL = [
    "ARIA roles improve accessibility",
    "Using semantic HTML and ARIA",
    "Consistent daily practice",
    "Vocabulary and problem-solving",
    "Only CSS matters",
    "Accessibility is optional",
    "Use div everywhere",
    "No need of labels"
];

const story = {
    text:
        "After learning ARIA from freeCodeCamp, the developer improved accessibility by using semantic HTML and ARIA roles.",
    questions: [
        {
            question: "What is the key takeaway from this story?",
            correct: "ARIA roles improve accessibility"
        },
        {
            question: "Which practice helped accessibility most?",
            correct: "Using semantic HTML and ARIA"
        }
    ]
};

const QuizPage = () => {
    const [qIndex, setQIndex] = useState(0);
    const [options, setOptions] = useState([]);
    const [selected, setSelected] = useState(null);

    const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);

    useEffect(() => {
        setSelected(null);

        const correct = story.questions[qIndex].correct;
        const wrong = OPTION_POOL.filter((o) => o !== correct);

        const finalOptions = shuffle([
            correct,
            ...shuffle(wrong).slice(0, 3)
        ]);

        setOptions(finalOptions);
    }, [qIndex]);

    const currentQ = story.questions[qIndex];

    return (
        <div style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
            <h3>📖 Story</h3>
            <p>{story.text}</p>

            <h4 style={{ marginTop: 20 }}>
                ❓ Question {qIndex + 1}
            </h4>

            <p><strong>{currentQ.question}</strong></p>

            {options.map((opt, i) => {
                let bg = "#e5e7eb";

                if (selected) {
                    if (opt === currentQ.correct) bg = "#16a34a";
                    else if (opt === selected) bg = "#dc2626";
                }

                return (
                    <button
                        key={i}
                        disabled={selected}
                        onClick={() => setSelected(opt)}
                        style={{
                            width: "100%",
                            padding: 12,
                            margin: "8px 0",
                            background: bg,
                            color: selected ? "white" : "black",
                            border: "none",
                            borderRadius: 6,
                            cursor: "pointer"
                        }}
                    >
                        {opt}
                    </button>
                );
            })}

            {selected && qIndex < story.questions.length - 1 && (
                <button
                    onClick={() => setQIndex(qIndex + 1)}
                    style={{
                        marginTop: 20,
                        padding: "10px 20px",
                        background: "#2563eb",
                        color: "white",
                        border: "none",
                        borderRadius: 6,
                        cursor: "pointer"
                    }}
                >
                    Next Question →
                </button>
            )}

            {selected && qIndex === story.questions.length - 1 && (
                <h3> Quiz Finished</h3>
            )}
        </div>
    );
};

export default QuizPage;
