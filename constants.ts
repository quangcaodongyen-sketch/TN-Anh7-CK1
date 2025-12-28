
import { Question } from './types';

export const POOL_6: Question[] = [
  // --- EASY ---
  {
    id: 1, unit: "Unit 1", difficulty: 'EASY',
    question: "We often ______ to school by bike every morning.",
    options: ["go", "goes", "going", "gone"],
    correctAnswer: 0, explanation: "Chủ ngữ 'We' dùng động từ nguyên mẫu ở thì hiện tại đơn."
  },
  {
    id: 2, unit: "Unit 2", difficulty: 'EASY',
    question: "There is a large ______ in my living room. We sit there to watch TV.",
    options: ["fridge", "sofa", "sink", "cupboard"],
    correctAnswer: 1, explanation: "Sofa là đồ vật dùng để ngồi trong phòng khách."
  },
  {
    id: 3, unit: "Unit 2", difficulty: 'EASY',
    imageUrl: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=500&q=80",
    question: "Look at the picture. What is this?",
    options: ["A wardrobe", "A microwave", "A dishwasher", "A bookshelf"],
    correctAnswer: 0, explanation: "Đây là một chiếc tủ quần áo (wardrobe)."
  },
  {
    id: 4, unit: "Unit 1", difficulty: 'EASY',
    question: "My school has a big ______. We play basketball there.",
    options: ["classroom", "library", "gym", "canteen"],
    correctAnswer: 2, explanation: "Gym là nơi tập thể dục và chơi các môn thể thao."
  },
  {
    id: 5, unit: "Vocabulary", difficulty: 'EASY',
    question: "Từ 'COMPASS' trong tiếng Việt có nghĩa là gì?",
    options: ["Cái thước kẻ", "Cái la bàn / com-pa", "Cái gọt bút chì", "Cái hộp bút"],
    correctAnswer: 1, explanation: "Compass vừa có nghĩa là la bàn, vừa là com-pa."
  },

  // --- MEDIUM ---
  {
    id: 6, unit: "Unit 3", difficulty: 'MEDIUM',
    question: "Lan is very ______. She likes to talk to everyone.",
    options: ["shy", "quiet", "creative", "talkative"],
    correctAnswer: 3, explanation: "Talkative (hay nói) là người thích trò chuyện."
  },
  {
    id: 7, unit: "Unit 4", difficulty: 'MEDIUM',
    question: "Life in the countryside is ______ than life in the city.",
    options: ["peacefuler", "more peaceful", "most peaceful", "peaceful"],
    correctAnswer: 1, explanation: "So sánh hơn của tính từ dài 'peaceful' là 'more peaceful'."
  },
  {
    id: 8, unit: "Unit 5", difficulty: 'MEDIUM',
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=80",
    question: "What natural wonder is this?",
    options: ["Island", "Mountain", "River", "Desert"],
    correctAnswer: 1, explanation: "Đây là một ngọn núi (mountain)."
  },
  {
    id: 9, unit: "Unit 5", difficulty: 'MEDIUM',
    question: "You ______ take a waterproof coat. It often rains there.",
    options: ["must", "mustn't", "can't", "shouldn't"],
    correctAnswer: 0, explanation: "Must (phải) thể hiện sự cần thiết."
  },
  {
    id: 10, unit: "Unit 3", difficulty: 'MEDIUM',
    question: "Listen! The girl ______ the piano in the music room.",
    options: ["plays", "play", "is playing", "are playing"],
    correctAnswer: 2, explanation: "Dấu hiệu 'Listen!' chỉ hành động đang diễn ra."
  },
  {
    id: 11, unit: "Unit 4", difficulty: 'MEDIUM',
    question: "The supermarket is ______ to the cinema.",
    options: ["near", "opposite", "next", "between"],
    correctAnswer: 2, explanation: "Cấu trúc 'next to' (kế bên)."
  },
  {
    id: 12, unit: "Unit 3", difficulty: 'MEDIUM',
    question: "My brother is ______. He can play many sports well.",
    options: ["active", "lazy", "funny", "clever"],
    correctAnswer: 0, explanation: "Active (năng động) liên quan đến việc chơi thể thao."
  },
  {
    id: 13, unit: "Unit 5", difficulty: 'MEDIUM',
    question: "Fansipan is the ______ mountain in Vietnam.",
    options: ["higher", "high", "highest", "more high"],
    correctAnswer: 2, explanation: "So sánh nhất 'the highest' (cao nhất)."
  },
  {
    id: 14, unit: "Unit 4", difficulty: 'MEDIUM',
    question: "Excuse me, ______ is the way to the post office?",
    options: ["where", "what", "which", "how"],
    correctAnswer: 0, explanation: "Dùng 'where' để hỏi vị trí/địa điểm."
  },
  {
    id: 15, unit: "Unit 1", difficulty: 'MEDIUM',
    question: "They ______ science and English on Tuesdays.",
    options: ["has", "have", "studies", "studying"],
    correctAnswer: 1, explanation: "They + have (có tiết học)."
  },

  // --- HARD ---
  {
    id: 16, unit: "Unit 6", difficulty: 'HARD',
    question: "At Tet, people ______ their houses with peach blossoms.",
    options: ["make", "build", "decorate", "clean"],
    correctAnswer: 2, explanation: "Decorate (trang trí) nhà cửa dịp Tết."
  },
  {
    id: 17, unit: "Grammar", difficulty: 'HARD',
    question: "How ______ students are there in your class?",
    options: ["much", "many", "long", "often"],
    correctAnswer: 1, explanation: "How many + danh từ số nhiều (students)."
  },
  {
    id: 18, unit: "Unit 6", difficulty: 'HARD',
    question: "You ______ visit a pagoda to pray for good luck.",
    options: ["should", "shouldn't", "mustn't", "couldn't"],
    correctAnswer: 0, explanation: "Should (nên) để đưa ra lời khuyên."
  },
  {
    id: 19, unit: "Grammar", difficulty: 'HARD',
    question: "There ______ any oranges in the fridge, but there ______ some apples.",
    options: ["isn't / are", "aren't / are", "isn't / is", "aren't / is"],
    correctAnswer: 1, explanation: "Oranges số nhiều (aren't), apples số nhiều (are)."
  },
  {
    id: 20, unit: "Mixed", difficulty: 'HARD',
    question: "No one in my class is ______ than Nam.",
    options: ["tallest", "taller", "the tallest", "as tall"],
    correctAnswer: 1, explanation: "So sánh hơn: No one is taller than... (Không ai cao hơn...)."
  }
];
