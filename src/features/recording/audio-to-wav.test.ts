import { expect, it } from "vitest";
import { encodeMonoWav, MAX_WAV_BYTES } from "./audio-to-wav";

it.each([45, 60, 90, 120])("encodes %i seconds as mono PCM within upload limits", async seconds => {
  const length = seconds * 16000;
  const input = new Float32Array(length);
  input[0] = 0.5;
  const blob = encodeMonoWav({
    numberOfChannels: 2, length, sampleRate: 16000, getChannelData: () => input,
  });
  const header = new DataView(await blob.slice(0, 46).arrayBuffer());
  expect(header.getUint16(22, true)).toBe(1);
  expect(header.getUint32(24, true)).toBe(16000);
  expect(header.getInt16(44, true)).toBe(16383);
  expect(blob.size).toBe(44 + length * 2);
  expect(blob.size).toBeLessThan(MAX_WAV_BYTES);
});
