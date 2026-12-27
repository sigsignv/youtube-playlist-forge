import { defineUnlistedScript } from "#imports";

export default defineUnlistedScript(() => {
  const script = document.currentScript;
  if (!script) {
    return;
  }

  console.log("Hello, Playlist!");

  script.addEventListener("exit", () => {
    console.log("Bye, Playlist!");
  });
});
