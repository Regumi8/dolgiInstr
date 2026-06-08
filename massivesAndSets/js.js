// 1
function getUniqueEmails(emails) {
    return [...new Set(emails)];
}

const emails = ['a@example.com', 'b@example.com', 'a@example.com', 'c@example.com'];
const uniqueEmails = getUniqueEmails(emails);
console.log('=== Задача 1 ===');
console.log('Исходный массив:', emails);
console.log('Уникальные email:', uniqueEmails);

// 2
function countUniqueVisitors(visitorIPs) {
    return new Set(visitorIPs).size;
}

const visitorIPs = ['192.168.0.1', '192.168.0.2', '192.168.0.1', '192.168.0.3'];
const uniqueVisitorsCount = countUniqueVisitors(visitorIPs);
console.log('\n=== Задача 2 ===');
console.log('IP-адреса посетителей:', visitorIPs);
console.log('Количество уникальных посетителей:', uniqueVisitorsCount);

// 3
function mergeParticipants(list1, list2) {
    return [...new Set([...list1, ...list2])];
}

const event1Participants = ['Иван', 'Мария', 'Петр'];
const event2Participants = ['Мария', 'Алексей', 'Иван'];
const allParticipants = mergeParticipants(event1Participants, event2Participants);
console.log('\n=== Задача 3 ===');
console.log('Участники 1-го мероприятия:', event1Participants);
console.log('Участники 2-го мероприятия:', event2Participants);
console.log('Все участники (без дублей):', allParticipants);

// 4
function findCommonItems(storeA, storeB) {
    const setB = new Set(storeB);
    return storeA.filter(item => setB.has(item));
}

const storeAItems = ['молоко', 'хлеб', 'масло'];
const storeBItems = ['хлеб', 'масло', 'сыр'];
const commonItems = findCommonItems(storeAItems, storeBItems);
console.log('\n=== Задача 4 ===');
console.log('Товары в магазине А:', storeAItems);
console.log('Товары в магазине Б:', storeBItems);
console.log('Товары, которые продавались в обоих магазинах:', commonItems);

// 5
function findMissingItems(storeA, storeB) {
    const setB = new Set(storeB);
    return storeA.filter(item => !setB.has(item));
}

const storeAItems2 = ['молоко', 'хлеб', 'масло'];
const storeBItems2 = ['хлеб', 'масло'];
const missingInB = findMissingItems(storeAItems2, storeBItems2);
console.log('\n=== Задача 5 ===');
console.log('Товары в магазине А:', storeAItems2);
console.log('Товары в магазине Б:', storeBItems2);
console.log('Товары, которые есть в А, но нет в Б:', missingInB);

//6
function isUserRegistered(registeredUsers, username) {
    return new Set(registeredUsers).has(username);
}

const registeredUsers = ['Иван', 'Мария', 'Петр'];
const usernameToCheck = 'Алексей';
const isRegistered = isUserRegistered(registeredUsers, usernameToCheck);
console.log('\n=== Задача 6 ===');
console.log('Зарегистрированные пользователи:', registeredUsers);
console.log('Проверяемый пользователь:', usernameToCheck);
console.log('Зарегистрирован?', isRegistered ? 'Да' : 'Нет');

// Проверка существующего пользователя
const existingUser = 'Мария';
const isExistingRegistered = isUserRegistered(registeredUsers, existingUser);
console.log(`Проверка пользователя "${existingUser}":`, isExistingRegistered ? 'Да' : 'Нет');

// 7
function getUniqueHashtags(hashtags) {
    return [...new Set(hashtags)];
}

const hashtags = ['#жара', '#отдых', '#жара', '#лето', '#отдых'];
const uniqueHashtags = getUniqueHashtags(hashtags);
console.log('\n=== Задача 7 ===');
console.log('Все хэштеги:', hashtags);
console.log('Уникальные хэштеги:', uniqueHashtags);
console.log('Количество уникальных хэштегов:', uniqueHashtags.length);

// 8
function hasSelectedAllOptions(allOptions, userOptions) {
    return allOptions.every(option => userOptions.includes(option));
}

const allOptions = ['VIP', 'Standard', 'Economy'];
const userOptions = ['VIP', 'Standard'];
const hasAllOptions = hasSelectedAllOptions(allOptions, userOptions);
console.log('\n=== Задача 8 ===');
console.log('Все доступные опции:', allOptions);
console.log('Выбранные пользователем опции:', userOptions);
console.log('Выбраны все опции?', hasAllOptions ? 'Да' : 'Нет');

// Проверка, когда выбраны все
const userOptionsAll = ['VIP', 'Standard', 'Economy'];
const hasAllOptions2 = hasSelectedAllOptions(allOptions, userOptionsAll);
console.log(`Проверка с опциями ${JSON.stringify(userOptionsAll)}:`, hasAllOptions2 ? 'Да' : 'Нет');

// 9
function isProductInStock(stockItems, product) {
    return new Set(stockItems).has(product);
}

const stockItems = ['ноутбук', 'клава', 'мышь', 'монитор'];
const productToCheck = 'принтер';
const isInStock = isProductInStock(stockItems, productToCheck);
console.log('\n=== Задача 9 ===');
console.log('Товары на складе:', stockItems);
console.log('Проверяемый товар:', productToCheck);
console.log('Товар в наличии?', isInStock ? 'Да' : 'Нет');

// Проверка существующего товара
const existingProduct = 'мышь';
const isExistingInStock = isProductInStock(stockItems, existingProduct);
console.log(`Проверка товара "${existingProduct}":`, isExistingInStock ? 'Да' : 'Нет');