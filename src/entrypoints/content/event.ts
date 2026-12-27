import * as v from "valibot";

declare global {
  interface DocumentEventMap {
    "yt-navigate-finish": CustomEvent<unknown>;
  }
}

const NavigateFinishDetailSchema = v.object({
  pageType: v.string(),
});

type Unsubscribe = () => void;

type Cleanup = () => void;

type PlaylistPageSetup = () => Promise<Cleanup | undefined>;

export function onPlaylistPageEnter(setup: PlaylistPageSetup): Unsubscribe {
  let cleanup: Cleanup | undefined;

  const runCleanup = () => {
    const currentCleanup = cleanup;
    cleanup = undefined;
    try {
      currentCleanup?.();
    } catch (error) {
      console.error("Failed to clean up:", error);
    }
  };

  const handleNavigateFinish = async (event: CustomEvent<unknown>) => {
    runCleanup();

    const parseResult = v.safeParse(NavigateFinishDetailSchema, event.detail);
    if (!parseResult.success || parseResult.output.pageType !== "playlist") {
      return;
    }

    try {
      cleanup = await setup();
    } catch (error) {
      console.error("Failed to set up:", error);
    }
  };
  document.addEventListener("yt-navigate-finish", handleNavigateFinish);

  return () => {
    document.removeEventListener("yt-navigate-finish", handleNavigateFinish);
    runCleanup();
  };
}
