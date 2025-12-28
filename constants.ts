
import { Question } from './types';

export const POOL_7: Question[] = [
  // Unit 1: Hobbies
  {
    id: 1, unit: "Unit 1: Hobbies", difficulty: 'EASY',
    question: "My hobby is ______ dolls. I have more than 20 now.",
    options: ["collect", "collects", "collecting", "collected"],
    correctAnswer: 2, explanation: "Sau 'is' hoặc động từ yêu thích, ta dùng V-ing để chỉ sở thích (collecting: việc sưu tầm)."
  },
  {
    id: 2, unit: "Unit 1: Hobbies", difficulty: 'MEDIUM',
    question: "______ is quite unusual. Not many people like it.",
    options: ["Riding a horse", "Playing football", "Watching TV", "Cycling"],
    correctAnswer: 0, explanation: "Theo sách giáo khoa, cưỡi ngựa (horse riding) được coi là một sở thích khá khác lạ (unusual)."
  },
  {
    id: 3, unit: "Unit 1: Hobbies", difficulty: 'MEDIUM',
    question: "The sun ______ in the East every morning.",
    options: ["rise", "rises", "rising", "rose"],
    correctAnswer: 1, explanation: "Thì hiện tại đơn diễn tả sự thật hiển nhiên. Chủ ngữ 'The sun' số ít nên thêm 's' vào động từ."
  },

  // Unit 2: Healthy Living
  {
    id: 4, unit: "Unit 2: Healthy Living", difficulty: 'EASY',
    question: "You should wear a hat and use suncream to avoid ______.",
    options: ["flu", "sunburn", "acne", "spots"],
    correctAnswer: 1, explanation: "Suncream (kem chống nắng) giúp tránh bị cháy nắng (sunburn)."
  },
  {
    id: 5, unit: "Unit 2: Healthy Living", difficulty: 'MEDIUM',
    question: "Eating too much ______ can make you put on weight.",
    options: ["tofu", "fast food", "vegetables", "fruit"],
    correctAnswer: 1, explanation: "Đồ ăn nhanh (fast food) chứa nhiều dầu mỡ dễ gây tăng cân."
  },
  {
    id: 6, unit: "Unit 2: Healthy Living", difficulty: 'HARD',
    question: "______ more fruit and vegetables to stay fit.",
    options: ["Eat", "Eats", "Eating", "To eat"],
    correctAnswer: 0, explanation: "Câu mệnh lệnh đưa ra lời khuyên bắt đầu bằng động từ nguyên thể."
  },

  // Unit 3: Community Service
  {
    id: 7, unit: "Unit 3: Community Service", difficulty: 'EASY',
    question: "They ______ books to homeless children last week.",
    options: ["donated", "donate", "donating", "donates"],
    correctAnswer: 0, explanation: "Dấu hiệu 'last week' là thì quá khứ đơn (donated)."
  },
  {
    id: 8, unit: "Unit 3: Community Service", difficulty: 'MEDIUM',
    question: "We ______ up litter in the park yesterday afternoon.",
    options: ["pick", "picked", "picking", "picks"],
    correctAnswer: 1, explanation: "Thì quá khứ đơn của 'pick' là 'picked'."
  },
  {
    id: 9, unit: "Unit 3: Community Service", difficulty: 'MEDIUM',
    question: "Tutor means ______ younger students with their lessons.",
    options: ["teaching", "helping", "cleaning", "building"],
    correctAnswer: 1, explanation: "Tutor có nghĩa là hướng dẫn/giúp đỡ học sinh yếu hơn học tập."
  },

  // Unit 4: Music and Arts
  {
    id: 10, unit: "Unit 4: Music and Arts", difficulty: 'MEDIUM',
    question: "This painting is ______ as the one I saw last week.",
    options: ["as expensive", "more expensive", "expensive", "most expensive"],
    correctAnswer: 0, explanation: "Cấu trúc so sánh bằng: as + adjective + as."
  },
  {
    id: 11, unit: "Unit 4: Music and Arts", difficulty: 'HARD',
    question: "Water puppetry ______ in the North of Viet Nam.",
    options: ["starts", "originated", "learned", "performed"],
    correctAnswer: 1, explanation: "Múa rối nước có nguồn gốc (originated) từ miền Bắc Việt Nam."
  },
  {
    id: 12, unit: "Unit 4: Music and Arts", difficulty: 'MEDIUM',
    question: "My taste in music is different ______ hers.",
    options: ["to", "as", "from", "with"],
    correctAnswer: 2, explanation: "Cấu trúc: different from (khác với)."
  },

  // Unit 5: Food and Drink
  {
    id: 13, unit: "Unit 5: Food and Drink", difficulty: 'MEDIUM',
    question: "How ______ milk do you need for your coffee?",
    options: ["many", "much", "some", "any"],
    correctAnswer: 1, explanation: "Milk là danh từ không đếm được nên dùng 'How much'."
  },
  {
    id: 14, unit: "Unit 5: Food and Drink", difficulty: 'EASY',
    question: "There isn't ______ water left in the bottle.",
    options: ["some", "any", "many", "a lot"],
    correctAnswer: 1, explanation: "Dùng 'any' trong câu phủ định với danh từ không đếm được."
  },
  {
    id: 15, unit: "Unit 5: Food and Drink", difficulty: 'HARD',
    question: "To make an omelette, you need to ______ the eggs first.",
    options: ["stew", "beat", "boil", "fry"],
    correctAnswer: 1, explanation: "Làm trứng cuộn cần phải đánh trứng (beat the eggs) trước."
  },

  // Unit 6: A Visit to a School
  {
    id: 16, unit: "Unit 6: A Visit to a School", difficulty: 'MEDIUM',
    question: "The Temple of Literature is ______ the first floor.",
    options: ["in", "at", "on", "to"],
    correctAnswer: 2, explanation: "Dùng giới từ 'on' cho các tầng (on the first floor)."
  },
  {
    id: 17, unit: "Unit 6: A Visit to a School", difficulty: 'MEDIUM',
    question: "Our school starts ______ 7.30 a.m. every day.",
    options: ["in", "at", "on", "for"],
    correctAnswer: 1, explanation: "Dùng 'at' trước mốc thời gian cụ thể."
  },
  {
    id: 18, unit: "Unit 6: A Visit to a School", difficulty: 'HARD',
    question: "Quoc Hoc - Hue is one of the ______ schools in Viet Nam.",
    options: ["old", "older", "oldest", "the oldest"],
    correctAnswer: 2, explanation: "So sánh nhất với tính từ ngắn: the + adj-est."
  },

  // Mixed Review
  {
    id: 19, unit: "Mixed Review", difficulty: 'MEDIUM',
    question: "Nick ______ playing computer games in his free time.",
    options: ["loves", "love", "loving", "to love"],
    correctAnswer: 0, explanation: "Chủ ngữ Nick (số ít) nên động từ 'love' thêm 's'."
  },
  {
    id: 20, unit: "Mixed Review", difficulty: 'HARD',
    question: "Although I don't really like music, I went to the ______.",
    options: ["concert", "art gallery", "stadium", "library"],
    correctAnswer: 0, explanation: "Concert (buổi hòa nhạc) là địa điểm liên quan nhất đến âm nhạc."
  }
];
