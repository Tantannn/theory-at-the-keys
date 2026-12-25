# Theory at the keys: project guide

Interactive music theory course for people who play piano or guitar but know no theory.
English and Vietnamese, phone and desktop. Browser only, no server.

## Stack
React 19 + TypeScript (strict, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`), Vite, React Compiler,
Tailwind 4, zod (saved data only), abcjs (sheet music, loaded with the first sheet shown), Vitest + Testing Library.

## Structure
```
src/app/               shell: App, useView (#learn / #practice / #songs / #explore), AppHeader, ErrorBoundary
src/features/
  course/              Learn page, saved progress, lessons/ (one file per lesson + catalog.ts for the order)
  practice/            Practice page, drills.ts (question makers), saved scores
  songs/               sheet music that plays: songs.ts (data), songScore (notes, ABC text), songPlayback, useSongPlayer
  explore/             circle of fifths, chords in a key, chord namer
  step/                one lesson screen: learn, play, quiz, rhythm, tap or score (real sheet music). Used by course and practice
  notation/            pictures: sheet/ (SheetMusic, note value legend), Staff, StepRuler, CircleOfFifths, RomanNumeralHelp
  instrument/          piano/, guitar/ (fretboard, chord shapes), midi/, playing/ (engine, player, metronome), dock toolbar, dots on keys and frets
src/core/              theory/ (pure music rules), i18n/, audio/, state/ (small stores), hotkeys.ts
src/ui/                Button, Card, Choice, Dialog, Page (scrolls), Panel, Row
```
Imports go down only: course, practice, songs, explore → step → notation, instrument → core, ui.

## Adding things
- **Lesson**: new file in `course/lessons/`, one line in `catalog.ts`. Tests check every lesson by themselves.
- **Guitar wording**: `onGuitar` on a step replaces text that talks about piano keys. `instrument: 'guitar'` or `'piano'` on a lesson hides it on the other one.
- **Song**: one entry in `songs/songs.ts`, public domain only. Melody in scale steps, chords in Roman numerals, so it works in every key.
- **Language**: add it to `LOCALES` and `Translated` (`core/i18n/text.ts`); the compiler lists every missing text.
- **Drill**: one question maker + one line in `practice/drills.ts`.
- **Chord type**: one line in `QUALITIES` (`core/theory/chords.ts`).
- **Step kind or picture**: extend the union in `step/types.ts`; the compiler lists every place to update.

## Rules
- User-facing text is `{ en, vi }` (type `Text`), shown with `useTranslate()`. Pure logic returns `Text` and never reads the language.
- MIDI numbers in the app are written pitch. Guitar sounds 12 lower; only the engine converts (`soundingPitch`).
- Side-by-side layouts use the `roomy:` variant, not `md:`: a phone held sideways is wide but too short.
- Lesson, step and drill ids are saved in people's browsers: never rename or reuse one.
- Music text: `"C4 D4"` = one after another, `"C4+E4+G4"` = together.
- Rhythm text counts eighth notes: `"2 1 1 4 | r2 2 4"` (`2` = quarter, `r` = rest, `|` = bar line).
- Sheet text (`core/theory/scoreText.ts`): `"C5:1.5 D5:0.5s | 8va[ G5:4- ] r:4"`, pitches as they sound, lengths in eighths, `^1` = finger. `pedal: "0-8 8-16"` = foot down, in eighths. abcjs has no 8va or pedal line: `octaveBracket.ts` and `pedalLine.ts` draw them.
- The bar moving along a sheet is one browser animation (`sheet/playhead.ts`), never React state per frame.
- Letter keys go through `core/physicalKey.ts`: UniKey replaces presses with finished letters that have no `code`.
- Clicks are scheduled ahead on the audio clock (`playing/metronome.ts`), never with a timer per beat.
- Look: dark only, tokens in `index.css`. Rose = home note or main action, sky = other notes. Key gradients live in `piano/pianoKeys.css`.
- Note names come from `spellFrom` / `spellScale`, never from a sharps-only list (F major has B♭, not A♯).
- State uses the small stores in `core/state`; pages react to keys through `useNoteInput` and `useKeyMarks`.
