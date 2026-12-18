import { expect, test } from "bun:test";
import { detectCharacters } from "../src/characters";
import { parseVtt } from "../src/subs";

test("falas curtas de oradores diferentes mantem o elenco", async () => {
  const cues = parseVtt(
    "WEBVTT\n\n00:00:01.000 --> 00:00:01.800\nALICE: oi\n\n00:00:01.900 --> 00:00:02.800\nBOB: tchau",
  );
  const { characters, cues: out } = await detectCharacters(cues, "teste");
  expect(characters.map((c) => c.name)).toEqual(["ALICE", "BOB"]);
  expect(out.map((c) => c.char)).toEqual(["c1", "c2"]);
  expect(out.map((c) => c.text)).toEqual(["oi", "tchau"]);
});
