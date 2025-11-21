function getMessage() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve("дані завантажилися успішно");
      }, 2000);
    });
  }

import { use } from "react";

export default function MessageComponent({ promise }) {
  const message = use(promise);

  return <p>{message}</p>;
}

  