import { useCallback, useState } from "react";

import { canEnter, checkOwnerCode, firstStage, nextStage, previousStage, STAGES, type Stage } from "@/lib/gift";
import { isPreviewHost } from "@/lib/preview-host";

import { Bouquet } from "./Bouquet";
import { BackButton, MusicControl, OwnerPreview } from "./Chrome";
import { Envelope } from "./Envelope";
import { Countdown, NewYear, Password } from "./Opening";
import { Final, Friendship, Letter, Poem, Tree } from "./Pages";

// One page that plays the gift in order: only the current scene is ever rendered, so nothing ahead can show early.
export function Gift() {
  const [stage, setStage] = useState<Stage>(() => firstStage(Date.now()));
  // Owner preview lives in this tab's memory only: a refresh ends it and it never reaches another visitor.
  const [preview, setPreview] = useState(false);
  const [ownerGate, setOwnerGate] = useState(false);
  const [run, setRun] = useState(0);
  // True only when the page is open inside Lovable's own preview, never on the published address.
  const [inLovablePreview] = useState(() => isPreviewHost(window.location.hostname));

  const go = useCallback(
    (to: Stage | undefined) => {
      if (!to || !canEnter(to, Date.now(), preview)) return;
      setStage(to);
      setRun((n) => n + 1);
    },
    [preview],
  );
  const forward = useCallback(() => go(nextStage(stage)), [go, stage]);
  const replay = useCallback(() => setRun((n) => n + 1), []);

  if (ownerGate) {
    return (
      <main className="gift-root">
        <Password
          title="OWNER CODE"
          action="START PREVIEW"
          check={checkOwnerCode}
          onCancel={() => setOwnerGate(false)}
          onUnlock={() => {
            setOwnerGate(false);
            setPreview(true);
          }}
        />
      </main>
    );
  }

  const key = `${stage}-${run}`;
  const scene = {
    countdown: <Countdown key={key} onDone={forward} onSecret={() => setOwnerGate(true)} />,
    reveal: <NewYear key={key} onDone={forward} />,
    password: <Password key={key} onUnlock={forward} />,
    envelope: <Envelope key={key} onOpened={forward} />,
    letter: <Letter key={key} onContinue={forward} />,
    poem: <Poem key={key} onContinue={forward} />,
    tree: <Tree key={key} onContinue={forward} />,
    friendship: <Friendship key={key} onContinue={forward} />,
    bouquet: <Bouquet key={key} onContinue={forward} onReplay={replay} />,
    final: <Final key={key} />,
  }[stage];

  // After the letter is open, the visitor can step back to see a section again.
  const canGoBack = !preview && STAGES.indexOf(stage) > STAGES.indexOf("letter");

  return (
    <main className="gift-root">
      {scene}
      {canGoBack ? <BackButton onClick={() => go(previousStage(stage))} /> : null}
      {inLovablePreview && !preview ? (
        // Only inside Lovable's own preview: one click starts the owner's rehearsal. Visitors never get this button.
        <button type="button" aria-label="Start owner preview" onClick={() => setPreview(true)} className="chrome-btn chrome-label absolute bottom-3 left-3">
          START PREVIEW
        </button>
      ) : null}
      <MusicControl />
      {preview ? (
        <OwnerPreview
          stage={stage}
          onJump={go}
          onReplay={replay}
          onExit={() => {
            setPreview(false);
            setStage(firstStage(Date.now()));
            setRun((n) => n + 1);
          }}
        />
      ) : null}
    </main>
  );
}
