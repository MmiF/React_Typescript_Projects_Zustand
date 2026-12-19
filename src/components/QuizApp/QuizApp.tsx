// ---------------------------------------------- Imports & Packages & Icons
import StartingPage from "./StartingPage";
import { useQuizAppStore } from "../../stores/useQuizAppStore";
import { FaArrowsRotate } from "react-icons/fa6";
// ---------------------------------------------- Loader FC
function QuizLoader() {
  return (
    <p aria-live="polite" className="animate-spin text-7xl">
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
    <>
      <h1>this is from QuizApp</h1>
    </>
  );
}

export default QuizApp;
