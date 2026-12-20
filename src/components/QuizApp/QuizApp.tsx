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
    <section
      className={css({
        shadow: "xl",
        bg: "white",
        width: "3xl",
        display: "flex",
        flexDirection: "column",
        gap: "8",
        p: "10",
        m: "2",
      })}
    >
      <div>
        <h1
          className={css({
            textAlign: "center",
            fontWeight: "bold",
            fontSize: "5xl",
          })}
        >
          What is the capital of france?
        </h1>
      </div>
      <div
        className={css({ display: "flex", justifyContent: "space-between" })}
      >
        <p>Question 1 of 5</p>
        <p>Scores: 0</p>
      </div>
      <div>
        <ul>
          <li
            className={css({
              bg: "mist.100",
              borderWidth: "3px",
              borderStyle: "solid",
              borderColor: "mist.200",
              mt: "3",
              mb: "3",
              rounded: "2xl",
              fontSize: "xl",
            })}
          >
            <button
              className={css({
                cursor: "pointer",
                w: "full",
                h: "full",
                px: "8",
                py: "6",
                textAlign: "left",
                transition: "all 0.3s",
                _hover: { bg: "mist.200" },
              })}
            >
              Dublin
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default QuizApp;
