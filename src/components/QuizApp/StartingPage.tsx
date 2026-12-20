// ---------------------------------------------- Import stores
import { useQuizAppStore } from "../../stores/useQuizAppStore";
import { css } from "../../../styled-system/css";

// ---------------------------------------------- Main FC
function StartingPage() {
  const startQuiz = useQuizAppStore((state) => state.startQuiz);

  return (
    <section
      className={css({
        margin: "3",
        width: "2xl",
        backgroundColor: "white",
        fontSize: "2xl",
        textAlign: "center",
        shadow: "lg",
        p: "5",
      })}
    >
      <article
        className={css({
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "7",
        })}
      >
        <h1
          className={css({
            fontSize: "5xl",
            fontWeight: "bolder",
            color: "orange.400",
            textTransform: "capitalize",
          })}
        >
          quiz time!
        </h1>
        <p className={css({ fontSize: "xl" })}>
          Test your knowledge with these fun questions
        </p>
        <button
          onClick={() => startQuiz()}
          className={css({
            cursor: "pointer",
            rounded: "md",
            bg: "orange.500",
            px: "7",
            py: "3",
            fontSize: "xl",
            color: "black",
            textTransform: "capitalize",
            _hover: { bg: "orange.400" },
          })}
        >
          Start quiz
        </button>
      </article>
    </section>
  );
}

export default StartingPage;
