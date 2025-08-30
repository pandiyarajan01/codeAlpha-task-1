import React, { useState } from "react";

export default function FlashcardApp() {
  const [flashcards, setFlashcards] = useState([
    { question: "What is the capital of France?", answer: "Paris" },
    { question: "What is 7 x 8?", answer: "56" },
    { question: "Who wrote Hamlet?", answer: "William Shakespeare" },
    { question: "What is the largest planet?", answer: "Jupiter" },
    { question: "What is the square root of 64?", answer: "8" },
    { question: "Which element has symbol O?", answer: "Oxygen" },
    { question: "Who painted Mona Lisa?", answer: "Leonardo da Vinci" },
    { question: "Which is the fastest land animal?", answer: "Cheetah" },
    { question: "What is H2O?", answer: "Water" },
    { question: "Which continent is Egypt in?", answer: "Africa" },
  ]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [newCard, setNewCard] = useState({ question: "", answer: "" });
  const [isEditing, setIsEditing] = useState(false);

  const nextCard = () => {
    setCurrentIndex((prev) => (prev + 1) % flashcards.length);
    setShowAnswer(false);
  };

  const prevCard = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? flashcards.length - 1 : prev - 1
    );
    setShowAnswer(false);
  };

  const addCard = () => {
    if (newCard.question && newCard.answer) {
      setFlashcards([...flashcards, newCard]);
      setNewCard({ question: "", answer: "" });
    }
  };

  const deleteCard = (index) => {
    const updated = flashcards.filter((_, i) => i !== index);
    setFlashcards(updated);
    setCurrentIndex(0);
  };

  const editCard = (index) => {
    setNewCard(flashcards[index]);
    setIsEditing(index);
  };

  const saveEdit = () => {
    const updated = [...flashcards];
    updated[isEditing] = newCard;
    setFlashcards(updated);
    setIsEditing(false);
    setNewCard({ question: "", answer: "" });
  };

  return (
    <div style={styles.container}>
      <h1>Flashcard Quiz App</h1>

      {flashcards.length > 0 ? (
        <div style={styles.card}>
          <h2>
            {showAnswer
              ? flashcards[currentIndex].answer
              : flashcards[currentIndex].question}
          </h2>
          <button onClick={() => setShowAnswer(!showAnswer)}>
            {showAnswer ? "Hide Answer" : "Show Answer"}
          </button>
          <div style={styles.nav}>
            <button onClick={prevCard}>Previous</button>
            <button onClick={nextCard}>Next</button>
          </div>
          <div style={styles.nav}>
            <button onClick={() => deleteCard(currentIndex)}>Delete</button>
            <button onClick={() => editCard(currentIndex)}>Edit</button>
          </div>
        </div>
      ) : (
        <h2>No flashcards available. Add one below!</h2>
      )}

      <div style={styles.form}>
        <input
          type="text"
          placeholder="Question"
          value={newCard.question}
          onChange={(e) =>
            setNewCard({ ...newCard, question: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Answer"
          value={newCard.answer}
          onChange={(e) => setNewCard({ ...newCard, answer: e.target.value })}
        />
        {isEditing !== false ? (
          <button onClick={saveEdit}>Save Edit</button>
        ) : (
          <button onClick={addCard}>Add Flashcard</button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    textAlign: "center",
    padding: "20px",
  },
  card: {
    background: "#f9f9f9",
    padding: "20px",
    margin: "20px auto",
    width: "320px",
    borderRadius: "10px",
    boxShadow: "0px 4px 8px rgba(0,0,0,0.1)",
  },
  nav: {
    marginTop: "10px",
    display: "flex",
    justifyContent: "space-around",
  },
  form: {
    marginTop: "20px",
  },
};
