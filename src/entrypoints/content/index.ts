import { defineContentScript } from "#imports";
import { onPlaylistPageEnter } from "./event";

export default defineContentScript({
  matches: ["https://www.youtube.com/*"],
  runAt: "document_start",
  allFrames: false,

  main(ctx) {
    const unsubscribe = onPlaylistPageEnter(() => {
      console.log("Hello Playlist!");
    });

    ctx.onInvalidated(unsubscribe);
  },
});
