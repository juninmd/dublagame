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

test("o nome do orador nunca aparece no karaoke, tenha quantas palavras tiver", async () => {
  const cues = parseVtt(
    [
      "WEBVTT",
      "00:00:01.000 --> 00:00:04.000\nDONA MARIA: bom dia, vizinho",
      "00:00:05.000 --> 00:00:08.000\nZE: bom dia",
      "00:00:09.000 --> 00:00:12.000\nO HOMEM DO GAS:olha o gas",
      "00:00:13.000 --> 00:00:16.000\nZE:opa",
    ].join("\n\n"),
  );
  const { characters, cues: out } = await detectCharacters(cues, "teste");
  expect(characters.map((c) => c.name)).toEqual(["DONA MARIA", "ZE", "O HOMEM DO GAS"]);
  // As palavras que acendem na tela sao exatamente as da fala, cada uma dentro do intervalo dela.
  expect(out.map((c) => c.words.map((w) => w.w).join(" "))).toEqual(out.map((c) => c.text));
  expect(out.map((c) => c.text)).toEqual(["bom dia, vizinho", "bom dia", "olha o gas", "opa"]);
  for (const c of out) expect(c.words.every((w) => w.t >= c.start && w.t < c.end)).toBe(true);
});
