// 1
function getUniqueEmails(emails) {
    // Создаём Set из массива (дубликаты удаляются автоматически)
    const uniqueSet = new Set(emails);
    
    // Превращаем Set обратно в массив
    const result = [];
    for (let item of uniqueSet) {
        result.push(item);
    }
    return result;
}

const emails = ['a@example.com', 'b@example.com', 'a@example.com', 'c@example.com'];
const uniqueEmails = getUniqueEmails(emails);
console.log('=== Задача 1 ===');
console.log('Уникальные email:', uniqueEmails);

// 2
function countUniqueVisitors(visitorIPs) {
    const uniqueSet = new Set(visitorIPs);
    return uniqueSet.size; // size - это длина Set'а
}

const visitorIPs = ['192.168.0.1', '192.168.0.2', '192.168.0.1', '192.168.0.3'];
const uniqueVisitorsCount = countUniqueVisitors(visitorIPs);
console.log('\n=== Задача 2 ===');
console.log('Количество уникальных посетителей:', uniqueVisitorsCount);

// 3
function mergeParticipants(list1, list2) {
    // Соединяем два массива в один
    const together = list1.concat(list2);
    // Set удаляет дубликаты
    const uniqueSet = new Set(together);
    // Превращаем обратно в массив
    const result = [];
    for (let item of uniqueSet) {
        result.push(item);
    }
    return result;
}

const event1Participants = ['Иван', 'Мария', 'Петр'];
const event2Participants = ['Мария', 'Алексей', 'Иван'];
const allParticipants = mergeParticipants(event1Participants, event2Participants);
console.log('\n=== Задача 3 ===');
console.log('Все участники (без дублей):', allParticipants);

// 4
function findCommonItems(storeA, storeB) {
    // Делаем Set из магазина Б для быстрого поиска
    const setB = new Set(storeB);
    
    // Проверяем каждый товар из А
    const common = [];
    for (let i = 0; i < storeA.length; i++) {
        if (setB.has(storeA[i])) { // has() проверяет, есть ли элемент в Set
            common.push(storeA[i]);
        }
    }
    return common;
}

const storeAItems = ['молоко', 'хлеб', 'масло'];
const storeBItems = ['хлеб', 'масло', 'сыр'];
const commonItems = findCommonItems(storeAItems, storeBItems);
console.log('\n=== Задача 4 ===');
console.log('Общие товары:', commonItems);

// 5
function findMissingItems(storeA, storeB) {
    const setB = new Set(storeB);
    
    const missing = [];
    for (let i = 0; i < storeA.length; i++) {
        if (!setB.has(storeA[i])) { // ! означает "НЕ" (если НЕТ в Set)
            missing.push(storeA[i]);
        }
    }
    return missing;
}

const storeAItems2 = ['молоко', 'хлеб', 'масло'];
const storeBItems2 = ['хлеб', 'масло'];
const missingInB = findMissingItems(storeAItems2, storeBItems2);
console.log('\n=== Задача 5 ===');
console.log('Товары, которые есть в А, но нет в Б:', missingInB);

// 6
function isUserRegistered(registeredUsers, username) {
    const setUsers = new Set(registeredUsers);
    return setUsers.has(username); // true если есть, false если нет
}

const registeredUsers = ['Иван', 'Мария', 'Петр'];
const usernameToCheck = 'Алексей';
const isRegistered = isUserRegistered(registeredUsers, usernameToCheck);
console.log('\n=== Задача 6 ===');
console.log(`Пользователь "${usernameToCheck}" зарегистрирован?`, isRegistered ? 'Да' : 'Нет');

// 7
function getUniqueHashtags(hashtags) {
    const uniqueSet = new Set(hashtags);
    
    const result = [];
    for (let item of uniqueSet) {
        result.push(item);
    }
    return result;
}

const hashtags = ['#жара', '#отдых', '#жара', '#лето', '#отдых'];
const uniqueHashtags = getUniqueHashtags(hashtags);
console.log('\n=== Задача 7 ===');
console.log('Уникальные хэштеги:', uniqueHashtags);

// 8
function hasSelectedAllOptions(allOptions, userOptions) {
    const setUser = new Set(userOptions);
    
    for (let i = 0; i < allOptions.length; i++) {
        if (!setUser.has(allOptions[i])) {
            return false; // нашли опцию, которой нет у пользователя
        }
    }
    return true; // все опции есть
}

const allOptions = ['VIP', 'Standard', 'Economy'];
const userOptions = ['VIP', 'Standard'];
const hasAllOptions = hasSelectedAllOptions(allOptions, userOptions);
console.log('\n=== Задача 8 ===');
console.log('Выбраны все опции?', hasAllOptions ? 'Да' : 'Нет');

// 9
function isProductInStock(stockItems, product) {
    const setStock = new Set(stockItems);
    return setStock.has(product);
}

const stockItems = ['ноутбук', 'клава', 'мышь', 'монитор'];
const productToCheck = 'принтер';
const isInStock = isProductInStock(stockItems, productToCheck);
console.log('\n=== Задача 9 ===');
console.log(`Товар "${productToCheck}" в наличии?`, isInStock ? 'Да' : 'Нет');