import MessageComponent from "./components/MessageComponent";
import { Suspense } from "react";

function getMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("дані, отримані через Promise.");
    }, 2000);
  });
}

export default function App() {
  const promise = getMessage();

  return (
    <Suspense fallback={<h2>Завантаження</h2>}>
      <MessageComponent promise={promise} />
    </Suspense>
  );
}
