// ---------------------------------------------- Import Packages & Icons
import StartingPage from "./StartingPage";
import { useQuizAppStore } from "../../stores/useQuizAppStore";
import { FaArrowsRotate } from "react-icons/fa6";
import { css } from "../../../styled-system/css";
// ---------------------------------------------- Loader FC
function QuizLoader() {
  return (
    <p
      aria-live="polite"
      // className="animate-spin text-7xl"
      className={css({ fontSize: "7xl", animation: "spin" })}
    >
      <FaArrowsRotate />
    </p>
  );
}
// ---------------------------------------------- Main FC
function QuizApp() {
  const isStartingPage = useQuizAppStore((state) => state.isStartingPage);
  const isLoading = useQuizAppStore((state) => state.isLoading);

  if (isStartingPage) {
    return <StartingPage />;
  }
  if (isLoading) {
    return <QuizLoader />;
  }
  return (
    <section className="text">
      <div>
        <h1>What is the capital of france?</h1>
      </div>
      <div>
        <p>Question 1 of 5</p>
        <p>Scores: 0</p>
      </div>
      <div>
        <ul>
          <li>Dublin</li>
          <li>Tehran</li>
          <li>Paris</li>
          <li>Oslo</li>
        </ul>
      </div>
    </section>
  );
}

export default QuizApp;
