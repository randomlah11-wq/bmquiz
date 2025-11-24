import { VocabItem } from './types';

export const VOCAB_LIST: VocabItem[] = [
  { id: 1, bm: 'menonton', zh: '观看 / 看' },
  { id: 2, bm: 'mewarna', zh: '着色 / 涂色' },
  { id: 3, bm: 'berbincang', zh: '讨论 / 商量' },
  { id: 4, bm: 'membantu', zh: '帮助' },
  { id: 5, bm: 'maklumat', zh: '资料 / 信息' },
  { id: 6, bm: 'rancangan', zh: '计划 / 节目' },
  { id: 7, bm: 'beberapa', zh: '几个 / 一些' },
  { id: 8, bm: 'anak emas', zh: '掌上明珠 / 父母最宠爱的孩子' },
  { id: 9, bm: 'ambil berat', zh: '关心 / 关照' },
  { id: 10, bm: 'ambil hati', zh: '介意 / 放在心上' },
  { id: 11, bm: 'bersungguh-sungguh', zh: '认真的 / 努力地' },
  { id: 12, bm: 'tinggal', zh: '居住 / 留下 / 剩下' },
  { id: 13, bm: 'ibu tunggal', zh: '单亲母亲' },
  { id: 14, bm: 'memang', zh: '确实 / 的确' },
  { id: 15, bm: 'menjaga', zh: '照顾 / 看管' },
  { id: 16, bm: 'berjaya', zh: '成功' }
];

export const getGeminiPrompt = (vocab: VocabItem[]) => `
Role: You are an expert Malay language teacher for Chinese-speaking primary school students (Age 7-12).

Task: Create a structured study set and quiz based on the provided vocabulary list.

Input Vocabulary:
${vocab.map(v => `- ${v.bm} (Meaning: ${v.zh})`).join('\n')}

Requirements:
1. **Study List**: Present the vocabulary clearly.
2. **MCQ Section**: Create 8 multiple-choice questions.
   - For each question, provide 4 options (A, B, C, D).
   - Provide the correct answer and a very short explanation (2 sentences max) in Chinese.
   - Tag difficulty as [Simple], [Medium], or [Hard].
3. **Fill-in-the-Blanks**: Create 8 questions where the student must guess the Malay word based on a Chinese context or description.
4. **Matching Game Data**: Create 8 pairs of Malay words and their Chinese meanings for a matching activity.

Output Format:
Please output strictly in **JSON** format so I can parse it programmatically. 
Structure:
{
  "mcq": [
    { "q": "Question text", "options": ["A", "B", "C", "D"], "answer": "Option Value", "explanation": "...", "difficulty": "Simple" }
  ],
  "fill": [
    { "question": "Chinese context...", "answer": "MalayWord" }
  ],
  "match": {
    "left": ["Malay1", "Malay2"...],
    "right": ["Chinese1", "Chinese2"...]
  }
}
`;