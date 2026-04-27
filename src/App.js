import { useState, useEffect } from "react";

function Mascot({ mood }) {
  const faces = {
    happy: "(◕‿◕)",
    neutral: "(•_•)",
    sad: "(╥﹏╥)",
  };

  return (
    <div className="flex flex-col items-center mt-2">
      <div className="text-4xl">{faces[mood]}</div>
    </div>
  );
}

export default function App() {
  const todayDate = new Date();
  const today = todayDate.getDate();
  const todayKey = todayDate.toDateString();

  const quotes = [
    "Disciplina é escolher o que queres mais sobre o que queres agora.",
    "Pequenos progressos diários constroem resultados extraordinários.",
    "Motivação começa o jogo, consistência ganha.",
    "Não esperes por vontade — cria hábito.",
    "O desconforto de hoje é a força de amanhã.",
    "Foco é dizer não ao que não importa.",
    "Resultados vêm de ações repetidas, não de intenções.",
    "Ser melhor 1% todos os dias muda tudo.",
    "Clareza cria ação. Ação cria progresso.",
    "Se fosse fácil, toda a gente fazia.",
  ];

  const quote = quotes[Math.floor(Math.random() * quotes.length)];

  const [goal, setGoal] = useState(
    () => JSON.parse(localStorage.getItem("goal")) || 2
  );
  const [water, setWater] = useState(
    () => JSON.parse(localStorage.getItem("water")) || 0
  );
  const [days, setDays] = useState(
    () => JSON.parse(localStorage.getItem("days")) || {}
  );

  const [exerciseLog, setExerciseLog] = useState(
    () => JSON.parse(localStorage.getItem("exerciseLog")) || {}
  );
  const [exercise, setExercise] = useState("");
  const [selectedDay, setSelectedDay] = useState(today);

  const [notes, setNotes] = useState(
    () => JSON.parse(localStorage.getItem("notes")) || []
  );
  const [newNote, setNewNote] = useState("");

  const [challenges, setChallenges] = useState(
    () => JSON.parse(localStorage.getItem("challenges")) || []
  );
  const [newChallenge, setNewChallenge] = useState("");

  useEffect(() => {
    const lastDay = localStorage.getItem("lastDay");
    if (lastDay !== todayKey) {
      setWater(0);
      localStorage.setItem("lastDay", todayKey);
    }
  }, [todayKey]);

  useEffect(
    () => localStorage.setItem("water", JSON.stringify(water)),
    [water]
  );
  useEffect(() => localStorage.setItem("goal", JSON.stringify(goal)), [goal]);
  useEffect(() => localStorage.setItem("days", JSON.stringify(days)), [days]);
  useEffect(
    () => localStorage.setItem("exerciseLog", JSON.stringify(exerciseLog)),
    [exerciseLog]
  );
  useEffect(
    () => localStorage.setItem("notes", JSON.stringify(notes)),
    [notes]
  );
  useEffect(
    () => localStorage.setItem("challenges", JSON.stringify(challenges)),
    [challenges]
  );

  useEffect(() => {
    setExercise(exerciseLog[selectedDay] || "");
  }, [selectedDay, exerciseLog]);

  const saveDay = () => {
    const success = water >= goal;
    setDays({ ...days, [today]: success ? "✓" : "X" });
  };

  const increase = () => setWater((w) => +(w + 0.25).toFixed(2));
  const decrease = () => setWater((w) => +Math.max(0, w - 0.25).toFixed(2));

  const saveExercise = () => {
    if (!exercise || exercise.trim() === "") return;

    setExerciseLog((prev) => ({
      ...prev,
      [selectedDay]: exercise.trim(),
    }));
  };

  const removeExercise = () => {
    const updated = { ...exerciseLog };
    delete updated[selectedDay];
    setExerciseLog(updated);
    setExercise("");
  };

  const addNote = () => {
    if (!newNote) return;
    setNotes([...notes, newNote]);
    setNewNote("");
  };

  const removeNote = (i) => {
    setNotes(notes.filter((_, index) => index !== i));
  };

  const addChallenge = () => {
    if (!newChallenge) return;
    setChallenges([
      ...challenges,
      { name: newChallenge, streak: 0, lives: 3, editing: false },
    ]);
    setNewChallenge("");
  };

  const updateChallenge = (i, success) => {
    const updated = [...challenges];

    if (success) {
      updated[i].streak += 1;
    } else {
      if (updated[i].lives > 0) {
        updated[i].lives -= 1;
      } else {
        updated[i].streak = 0;
      }
    }

    setChallenges(updated);
  };

  const removeChallenge = (i) => {
    setChallenges(challenges.filter((_, index) => index !== i));
  };

  const toggleEdit = (i) => {
    const updated = [...challenges];
    updated[i].editing = !updated[i].editing;
    setChallenges(updated);
  };

  const updateName = (i, value) => {
    const updated = [...challenges];
    updated[i].name = value;
    setChallenges(updated);
  };

  let mood = "neutral";
  if (water >= goal) mood = "happy";
  if (water < goal && days[today] === "X") mood = "sad";

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center p-4">
      <div className="w-full max-w-md space-y-4">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold">Alex 2.0</h1>
          <p className="text-sm italic mt-2 text-gray-600">"{quote}"</p>
          <Mascot mood={mood} />
        </div>

        {/* Desafios */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <div className="flex justify-between mb-2">
            <span className="font-semibold">🏆 Desafios Ativos</span>
            <div className="flex gap-2">
              <input
                value={newChallenge}
                onChange={(e) => setNewChallenge(e.target.value)}
                placeholder="Novo desafio"
                className="border p-1 text-xs rounded"
              />
              <button
                onClick={addChallenge}
                className="bg-gray-200 px-2 py-1 text-xs rounded"
              >
                + Criar
              </button>
            </div>
          </div>

          {challenges.map((c, i) => (
            <div key={i} className="mb-3">
              <div className="flex justify-between items-center">
                {c.editing ? (
                  <input
                    value={c.name}
                    onChange={(e) => updateName(i, e.target.value)}
                    className="border rounded text-sm p-1"
                  />
                ) : (
                  <p className="font-medium">{c.name}</p>
                )}

                <div className="flex gap-2">
                  <button onClick={() => toggleEdit(i)}>✏️</button>
                  <button onClick={() => removeChallenge(i)}>🗑️</button>
                </div>
              </div>

              <p className="text-xs mt-1">
                🔥 {c.streak} | {"❤️".repeat(c.lives)}
              </p>

              <div className="flex gap-2 mt-1">
                <button
                  onClick={() => updateChallenge(i, true)}
                  className="bg-green-200 px-2 rounded"
                >
                  ✓
                </button>
                <button
                  onClick={() => updateChallenge(i, false)}
                  className="bg-red-200 px-2 rounded"
                >
                  X
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Água */}
        <div className="bg-white p-4 rounded-2xl shadow text-center">
          <div className="flex justify-between mb-2">
            <span>💧 Água</span>
            <input
              type="number"
              step="0.25"
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
              className="w-16 text-center border rounded"
            />
          </div>

          <p className="text-3xl font-bold text-blue-600">
            {water} / {goal}L
          </p>

          <div className="flex justify-center gap-4 mt-2">
            <button
              onClick={decrease}
              className="w-10 h-10 bg-gray-200 rounded-full"
            >
              -
            </button>
            <button
              onClick={increase}
              className="w-10 h-10 bg-gray-200 rounded-full"
            >
              +
            </button>
          </div>

          <button
            onClick={saveDay}
            className="mt-3 w-full bg-gray-800 text-white py-2 rounded-lg"
          >
            Guardar Dia
          </button>
        </div>

        {/* Exercícios */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <p className="font-semibold mb-2">📅 Log de Exercícios</p>

          <div className="flex justify-center items-center gap-4 mb-3">
            <button onClick={() => setSelectedDay((d) => Math.max(1, d - 1))}>
              ⬅️
            </button>
            <span className="font-bold">Dia {selectedDay}</span>
            <button onClick={() => setSelectedDay((d) => Math.min(30, d + 1))}>
              ➡️
            </button>
          </div>

          <input
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
            className="w-full border rounded p-2 mb-2"
            placeholder="Workout para este dia"
          />

          <button
            onClick={saveExercise}
            className="w-full bg-gray-800 text-white py-2 rounded-lg"
          >
            Guardar
          </button>
          <button
            onClick={removeExercise}
            className="w-full mt-2 bg-red-200 py-2 rounded-lg"
          >
            Apagar
          </button>
        </div>

        {/* Notas */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <p className="font-semibold mb-2">📝 Notas</p>

          <input
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            className="w-full border rounded p-2 mb-2"
          />

          <button
            onClick={addNote}
            className="w-full bg-gray-800 text-white py-2 rounded-lg"
          >
            Adicionar
          </button>

          <ul className="text-sm mt-2 space-y-1">
            {notes.map((n, i) => (
              <li key={i} className="flex justify-between">
                {n}
                <button onClick={() => removeNote(i)}>🗑️</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
