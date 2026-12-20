import QuizApp from "./QuizApp";
import { css } from "../../../styled-system/css";

function QuizAppContainer() {
  return (
    <section
      // className="flex h-screen items-center justify-center bg-orange-50"
      className={css({
        display: "flex",
        height: "screen",
        alignItems: "center",
        justifyContent: "center",
        bg: "orange.50",
      })}
    >
      <QuizApp />
    </section>
  );
}

export default QuizAppContainer;
