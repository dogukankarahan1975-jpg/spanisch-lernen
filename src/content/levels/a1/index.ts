// A1: Grammatik- und Wortschatzlektionen wechseln sich ab (withVocab verteilt die Wortlektionen in jedes Kapitel).
import type { LevelDef, Lesson } from '../../types';
import { withVocab } from '../../vocab';
import { A1_CH1, A1_CH1_VOCAB } from './ch1';
import { A1_CH2, A1_CH2_VOCAB } from './ch2';
import { A1_CH3, A1_CH3_VOCAB } from './ch3';
import { A1_CH4, A1_CH4_VOCAB } from './ch4';
import { A1_CH5, A1_CH5_VOCAB } from './ch5';
import { A1_CH6, A1_CH6_VOCAB } from './ch6';
import { A1_CH7, A1_CH7_VOCAB } from './ch7';
import { A1_CH8, A1_CH8_VOCAB } from './ch8';
import { A1_CH9, A1_CH9_VOCAB } from './ch9';
import { A1_CH10, A1_CH10_VOCAB } from './ch10';
import { A1_CH11, A1_CH11_VOCAB } from './ch11';
import { A1_CH12, A1_CH12_VOCAB } from './ch12';
import { A1_CH13, A1_CH13_VOCAB } from './ch13';

const A1_VOCAB: Record<string, Lesson[]> = {
  'a1-1': A1_CH1_VOCAB,
  'a1-2': A1_CH2_VOCAB,
  'a1-3': A1_CH3_VOCAB,
  'a1-4': A1_CH4_VOCAB,
  'a1-5': A1_CH5_VOCAB,
  'a1-6': A1_CH6_VOCAB,
  'a1-7': A1_CH7_VOCAB,
  'a1-8': A1_CH8_VOCAB,
  'a1-9': A1_CH9_VOCAB,
  'a1-10': A1_CH10_VOCAB,
  'a1-11': A1_CH11_VOCAB,
  'a1-12': A1_CH12_VOCAB,
  'a1-13': A1_CH13_VOCAB,
};

export const A1: LevelDef = {
  id: 'a1',
  code: 'A1',
  title: 'A1 – Die Grundlagen',
  description: 'Die wichtigsten Sätze für den Alltag in Spanien: sich vorstellen, Familie, Wohnung, Einkaufen, Uhrzeit und Tagesablauf. Grammatik Schritt für Schritt.',
  optionCount: 4,
  chapters: [A1_CH1, A1_CH2, A1_CH3, A1_CH4, A1_CH5, A1_CH6, A1_CH7, A1_CH8, A1_CH9, A1_CH10, A1_CH11, A1_CH12, A1_CH13].map((ch) => withVocab(ch, A1_VOCAB, ['a1-13'])),
};
