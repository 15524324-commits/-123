export interface Level {
  id: number;
  name: string;
  description: string;
  type: 'keys' | 'words' | 'sentences';
  data: { text: string, pinyin: string }[];
}

export const LEVELS: Level[] = [
  {
    id: 1,
    name: "生字练习 (一)",
    description: "练习：匹、妹、波、纹",
    type: 'words',
    data: [
      { text: '匹配', pinyin: 'pi pei' },
      { text: '布匹', pinyin: 'bu pi' },
      { text: '妹妹', pinyin: 'mei mei' },
      { text: '姐妹', pinyin: 'jie mei' },
      { text: '波浪', pinyin: 'bo lang' },
      { text: '水波', pinyin: 'shui bo' },
      { text: '花纹', pinyin: 'hua wen' },
      { text: '条纹', pinyin: 'tiao wen' }
    ]
  },
  {
    id: 2,
    name: "生字练习 (二)",
    description: "练习：恋、舍、求、奔",
    type: 'words',
    data: [
      { text: '留恋', pinyin: 'liu lian' },
      { text: '依恋', pinyin: 'yi lian' },
      { text: '舍得', pinyin: 'she de' },
      { text: '舍弃', pinyin: 'she qi' },
      { text: '请求', pinyin: 'qing qiu' },
      { text: '要求', pinyin: 'yao qiu' },
      { text: '奔跑', pinyin: 'ben pao' },
      { text: '飞奔', pinyin: 'fei ben' }
    ]
  },
  {
    id: 3,
    name: "造句挑战 (一)",
    description: "练习完整的句子",
    type: 'sentences',
    data: [
      { text: '这匹小马真可爱', pinyin: 'zhe pi xiao ma zhen ke ai' },
      { text: '我的妹妹今年五岁了', pinyin: 'wo de mei mei jin nian wu sui le' },
      { text: '湖面上荡起层层波浪', pinyin: 'hu mian shang dang qi ceng ceng bo lang' },
      { text: '这件衣服上有漂亮的花纹', pinyin: 'zhe jian yi fu shang you piao liang de hua wen' }
    ]
  },
  {
    id: 4,
    name: "造句挑战 (二)",
    description: "练习完整的句子",
    type: 'sentences',
    data: [
      { text: '我留恋家乡的美景', pinyin: 'wo liu lian jia xiang de mei jing' },
      { text: '我们要学会舍弃坏习惯', pinyin: 'wo men yao xue hui she qi huai xi guan' },
      { text: '他请求妈妈给他买一本书', pinyin: 'ta qing qiu ma ma gei ta mai yi ben shu' },
      { text: '孩子们在操场上奔跑', pinyin: 'hai zi men zai cao chang shang ben pao' }
    ]
  }
];

export const KEYBOARD_LAYOUT = [
  ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
  ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ';'],
  ['z', 'x', 'c', 'v', 'b', 'n', 'm', ',', '.', '/'],
  ['space']
];

export const FINGER_MAP: Record<string, { hand: 'left' | 'right', finger: string, color: string }> = {
  'q': { hand: 'left', finger: 'pinky', color: 'bg-pink-400' },
  'a': { hand: 'left', finger: 'pinky', color: 'bg-pink-400' },
  'z': { hand: 'left', finger: 'pinky', color: 'bg-pink-400' },
  'w': { hand: 'left', finger: 'ring', color: 'bg-orange-400' },
  's': { hand: 'left', finger: 'ring', color: 'bg-orange-400' },
  'x': { hand: 'left', finger: 'ring', color: 'bg-orange-400' },
  'e': { hand: 'left', finger: 'middle', color: 'bg-yellow-400' },
  'd': { hand: 'left', finger: 'middle', color: 'bg-yellow-400' },
  'c': { hand: 'left', finger: 'middle', color: 'bg-yellow-400' },
  'r': { hand: 'left', finger: 'index', color: 'bg-green-400' },
  'f': { hand: 'left', finger: 'index', color: 'bg-green-400' },
  'v': { hand: 'left', finger: 'index', color: 'bg-green-400' },
  't': { hand: 'left', finger: 'index', color: 'bg-green-400' },
  'g': { hand: 'left', finger: 'index', color: 'bg-green-400' },
  'b': { hand: 'left', finger: 'index', color: 'bg-green-400' },
  'y': { hand: 'right', finger: 'index', color: 'bg-blue-400' },
  'h': { hand: 'right', finger: 'index', color: 'bg-blue-400' },
  'n': { hand: 'right', finger: 'index', color: 'bg-blue-400' },
  'u': { hand: 'right', finger: 'index', color: 'bg-blue-400' },
  'j': { hand: 'right', finger: 'index', color: 'bg-blue-400' },
  'm': { hand: 'right', finger: 'index', color: 'bg-blue-400' },
  'i': { hand: 'right', finger: 'middle', color: 'bg-indigo-400' },
  'k': { hand: 'right', finger: 'middle', color: 'bg-indigo-400' },
  ',': { hand: 'right', finger: 'middle', color: 'bg-indigo-400' },
  'o': { hand: 'right', finger: 'ring', color: 'bg-purple-400' },
  'l': { hand: 'right', finger: 'ring', color: 'bg-purple-400' },
  '.': { hand: 'right', finger: 'ring', color: 'bg-purple-400' },
  'p': { hand: 'right', finger: 'pinky', color: 'bg-rose-400' },
  ';': { hand: 'right', finger: 'pinky', color: 'bg-rose-400' },
  '/': { hand: 'right', finger: 'pinky', color: 'bg-rose-400' },
  'space': { hand: 'right', finger: 'thumb', color: 'bg-slate-400' }
};
