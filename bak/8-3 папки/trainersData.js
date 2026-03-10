// trainersData.js
import trainer1 from './assets/trainers/ivanov.webp';
import trainer2 from './assets/trainers/petrova.webp';
import trainer3 from './assets/trainers/sokolov.webp';

export const trainers = [
    { 
        id: 1, 
        name: "Алексей Иванов", 
        rank: "Pro PGA", 
        exp: "15 лет", 
        price: 6000, 
        photo: trainer1,
        bio: "Алексей — сертифицированный профессионал PGA с опытом работы в ведущих гольф-академиях Европы. Специализируется на исправлении сложных ошибок в свинге и подготовке к турнирам."
    },
    { 
        id: 2, 
        name: "Мария Петрова", 
        rank: "Master Instructor", 
        exp: "8 лет", 
        price: 5000, 
        photo: trainer2,
        bio: "Мария разработала уникальную методику обучения для начинающих, позволяющую выйти на поле уже через 5 занятий. Призер национальных чемпионатов."
    },
    { 
        id: 3, 
        name: "Дмитрий Соколов", 
        rank: "Senior Coach", 
        exp: "12 лет", 
        price: 5500, 
        photo: trainer3,
        bio: "Дмитрий — эксперт по биомеханике гольфа. Помогает игрокам любого уровня увеличить дистанцию удара и стабильность игры с помощью анализа данных симулятора."
    }
];