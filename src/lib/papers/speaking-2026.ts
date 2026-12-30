export type Speaking2026Paper = {
  id: string;
  paperNumber: string;
  date: string;
  time: string;
  topic: string;
  starter: string;
  hints: string[];
  examples: [string, string];
  partADiscussionPoints: string[];
  partBQuestions: string[];
};

export const speaking2026Papers: Speaking2026Paper[] = [
  {
    id: "2026-1-1",
    paperNumber: "1.1",
    date: "3.10 (TUE)",
    time: "17:00",
    topic: "Two-Dish Rice meals",
    starter: "I think low prices are the main reason people choose two-dish rice. Do you think tourists would like it too?",
    hints: [
      "回想最近一次買飯，說出你選的兩道菜和原因。",
      "比較平日上學和假日的午餐選擇。",
      "說明時間限制，再舉一個方便攜帶的例子。",
      "先訂預算，再說哪種情況下你願意多付一點。",
      "指出排隊時的困難，再提出圖像餐牌等具體做法。",
      "用一條短片如何影響你選店作例子。",
      "把飲食文化連到街坊習慣或家庭回憶。",
      "比較物價上漲時學生和上班族的午餐選擇。",
    ],
    examples: [
      "Yes. I often get tomato and egg with steamed fish after school. I like being able to choose what goes into my lunch.",
      "Yes, and the hardest part is usually choosing just two dishes. Last Friday I picked tomato and egg because it reminds me of my grandmother’s cooking. Then I added steamed fish, something I rarely make at home. For the price of a sandwich I got a hot meal and a little taste of home.",
    ],
    partADiscussionPoints: [
      "Why it is popular in Hong Kong",
      "Advantages and disadvantages of eating such meals",
      "How to promote it to tourists",
      "Anything else you think is important",
    ],
    partBQuestions: [
      'Have you ever eaten "Two-Dish Rice" meals?',
      "What do you prefer to have at lunch time?",
      "What do you eat for a meal if you are in a hurry?",
      "Is food quality or price more important?",
      'How can "Two-Dish Rice" eateries improve and expand their services?',
      'How do social media influencers promote "Two-Dish Rice" meals?',
      'Do you agree that "Two-Dish Rice" will become a culture in HK?',
      "Do you think economic conditions will change food culture?",
    ],
  },
  {
    id: "2026-1-2",
    paperNumber: "1.2",
    date: "3.10 (TUE)",
    time: "18:00",
    topic: "Financial Literacy",
    starter: "Our school should ask everyone to keep a spending diary for a week. Would that actually help students save?",
    hints: [
      "從一筆容易忽略的小額消費，說到月底的總開支。",
      "給出具體金額，說明儲蓄目標和剩餘金錢的用途。",
      "比較即時消費的滿足感和長期目標。",
      "回想一次衝動購物，再說你現在如何做決定。",
      "區分收入不足和消費習慣兩個原因。",
      "用朋友聚餐的場景，示範如何提出平價替代方案。",
      "舉出一次突發維修或醫療開支，解釋備用金的作用。",
      "談談家庭討論金錢的機會和校內實踐。",
    ],
    examples: [
      "Small purchases are easy to forget. If I buy a drink every day, I may spend much more than I planned by Friday.",
      "I think the problem is that we make spending decisions one at a time. A twenty-dollar drink feels cheap, but five of them cost a hundred dollars. I only noticed that when I checked a week of payments on my phone. Seeing the total made it easier to decide what I could cut.",
    ],
    partADiscussionPoints: [
      "Importance of being financially literate",
      "Strategies for students to adopt to save money",
      "How to promote financial education at school",
      "Anything else you think is important",
    ],
    partBQuestions: [
      "Why do people think managing money is difficult?",
      "If you were given a thousand dollars, how much will you save?",
      "Why don't people nowadays have a habit of money saving?",
      "Do you think you buy more things than you need?",
      "Why is it difficult for some people to save money?",
      "How does peer pressure influence teenagers in financial decisions?",
      "Is having an emergency fund important for you and your family?",
      "Why there are some people with weaker financial concepts?",
    ],
  },
  {
    id: "2026-1-3",
    paperNumber: "1.3",
    date: "3.10 (TUE)",
    time: "19:00",
    topic: "Online Dishonesty",
    starter: "I think it is fine to edit a photo as long as it makes you look better. Where would you draw the line?",
    hints: [
      "用一天中的兩個時間點交代頻率和用途。",
      "以朋友信任為例，區分保留私隱和說謊。",
      "說明圖片如何補充文字，並考慮相中人的意願。",
      "描述一個不涉及真名的例子，交代你如何發現問題。",
      "比較調整亮度和改變事實兩種修圖。",
      "以獎項或成績為例，解釋為何有人只展示成功一面。",
      "區分協助改文法和代寫親身經歷，說出你的界線。",
      "先查原始來源和日期，再用另一個獨立來源核對。",
    ],
    examples: [
      "Yes, I check social media every evening. I mainly use it to share photos with friends and see what my school clubs are doing.",
      "I check it a few times a day, but I post very little. On the bus I usually look for updates from our basketball team. In the evening I send clips to friends. I used to scroll before bed too, until I realised that a five-minute break was taking half an hour.",
    ],
    partADiscussionPoints: [
      "Why people are dishonest online",
      "What you would think if your friends lied online",
      "How to protect people from lies online",
      "Anything else you think is important",
    ],
    partBQuestions: [
      "Do you often use social media?",
      "Is it important to be honest online?",
      "Would you like to add photo to your posts on social media?",
      "Have you ever seen people being dishonest online?",
      "Do you agree with people posting edited photos?",
      "Is it common for people to exaggerate their achievements online?",
      "Is it dishonest to post text online that is written by AI?",
      "How do you make sure the information online is true?",
    ],
  },
];
