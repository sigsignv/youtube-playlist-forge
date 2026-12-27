import { defineContentScript, injectScript } from "#imports";
import { onPlaylistPageEnter } from "./event";

export default defineContentScript({
  matches: ["https://www.youtube.com/*"],
  runAt: "document_start",
  allFrames: false,

  main(ctx) {
    const unsubscribe = onPlaylistPageEnter(async () => {
      const { script } = await injectScript("/injected.js");

      return () => {
        script.dispatchEvent(new Event("exit"));
      };
    });

    ctx.onInvalidated(unsubscribe);
  },
});
