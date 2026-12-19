// ---------------------------------------------- Imports and Packages
import { useQuizAppStore } from "../../stores/useQuizAppStore";

// ---------------------------------------------- FC
function StartingPage() {
  const startQuiz = useQuizAppStore((state) => state.startQuiz);

  return (
    <section className="m-3 w-2xl rounded-xl bg-white py-10 text-center shadow-xl">
      <article className="flex flex-col items-center justify-center gap-7">
        <h1 className="text-5xl font-bold text-orange-400 capitalize">
          quiz time!
        </h1>
        <p className="text-xl">Test your knowledge with these fun questions</p>
        <button
          onClick={() => startQuiz()}
          className="cursor-pointer rounded-md bg-orange-500 px-7 py-3 text-xl text-black capitalize hover:bg-orange-400"
        >
          Start quiz
        </button>
      </article>
    </section>
  );
}

export default StartingPage;
