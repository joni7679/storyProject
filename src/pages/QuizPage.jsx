import { useEffect, useState } from "react";
import { story } from "../data/stories";
import { OPTION_POOL } from "../data/OPTION_POOL";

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
        <div >
            <h3> Story</h3>
            <p>{story.text}</p>

            <h4 style={{ marginTop: 20 }}>
                Question {qIndex + 1}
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
                <button  className="px-4 py-2 bg-blue-500 text-white cursor-pointer rounded-2xl"
                    onClick={() => setQIndex(qIndex + 1)}
                    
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
