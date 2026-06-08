// 1
function getDaysUntilBirthday(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    
    const birthDay = birth.getDate();
    const birthMonth = birth.getMonth();
    
    let nextBirthday = new Date(today.getFullYear(), birthMonth, birthDay);
    
    if (nextBirthday < today) {
        nextBirthday = new Date(today.getFullYear() + 1, birthMonth, birthDay);
    }
    
    const diffTime = nextBirthday - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return {
        daysLeft: diffDays,
        nextBirthday: nextBirthday.toLocaleDateString('ru-RU'),
        message: diffDays === 0 ? '🎂 С ДНЁМ РОЖДЕНИЯ! 🎉' : `До дня рождения осталось ${diffDays} дней`
    };
}

// Проверка задания 1
const birthDate = '2005-04-08';
const birthdayInfo = getDaysUntilBirthday(birthDate);
console.log('=== Задание 1 ===');
console.log(`Дата рождения: ${birthDate}`);
console.log(birthdayInfo.message);
console.log(`Следующий день рождения: ${birthdayInfo.nextBirthday}`);

// 2
function calculateWorkTime(startWork, endWork) {
    const start = new Date(startWork.replace(' ', 'T'));
    const end = new Date(endWork.replace(' ', 'T'));
    
    const diffMs = end - start;
    
    if (diffMs < 0) {
        return 'Ошибка: дата окончания раньше даты начала';
    }
    
    const totalMinutes = Math.floor(diffMs / (1000 * 60));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    
    return {
        hours: hours,
        minutes: minutes,
        totalHours: (totalMinutes / 60).toFixed(2),
        formatted: `${hours} ч ${minutes} мин`
    };
}

// Проверка задания 2
const startWork = '2026-05-15 09:00:00';
const endWork = '2026-08-15 17:45:00';
const workTime = calculateWorkTime(startWork, endWork);
console.log('\n=== Задание 2 ===');
console.log(`Начало работы: ${startWork}`);
console.log(`Конец работы: ${endWork}`);
console.log(`Отработано: ${workTime.formatted}`);
console.log(`Всего часов: ${workTime.totalHours}`);

// 3
function extendSubscription(subscriptionEndDate) {
    const today = new Date();
    const endDate = new Date(subscriptionEndDate);
    
    const todayStr = today.toISOString().split('T')[0];
    const endDateStr = subscriptionEndDate;
    
    let newEndDate = null;
    let isExtended = false;
    let message = '';
    
    if (todayStr === endDateStr) {
        const currentEnd = new Date(subscriptionEndDate);
        newEndDate = new Date(currentEnd);
        newEndDate.setDate(currentEnd.getDate() + 30);
        isExtended = true;
        message = `Подписка истекает сегодня! Автоматически продлена на 30 дней.`;
    } else if (new Date(endDateStr) < today) {
        message = `Подписка уже истекла ${new Date(endDateStr).toLocaleDateString('ru-RU')}`;
    } else {
        const daysLeft = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
        message = `Подписка активна. Осталось дней: ${daysLeft}`;
    }
    
    return {
        originalEndDate: subscriptionEndDate,
        newEndDate: newEndDate ? newEndDate.toISOString().split('T')[0] : null,
        isExtended: isExtended,
        message: message
    };
}

// Проверка задания 3
const subscriptionEndDate = '2026-07-11';
const subscription = extendSubscription(subscriptionEndDate);
console.log('\n=== Задание 3 ===');
console.log(`Дата окончания подписки: ${subscriptionEndDate}`);
console.log(subscription.message);
if (subscription.isExtended) {
    console.log(`Новая дата окончания: ${subscription.newEndDate}`);
}

// 4
function isMeetingInFuture(meetingDate) {
    const meeting = new Date(meetingDate.replace(' ', 'T'));
    const now = new Date();
    return meeting > now;
}

// Проверка задания 4
const meetingDate = '2026-06-11 15:30:00';
const isFuture = isMeetingInFuture(meetingDate);
console.log('\n=== Задание 4 ===');
console.log(`Дата встречи: ${meetingDate}`);
console.log(`Текущая дата: ${new Date().toLocaleString('ru-RU')}`);
console.log(`Встреча в будущем: ${isFuture ? 'Да' : 'Нет'}`);

// 5
function getUpcomingEvents(events) {
    const now = new Date();
    
    return events.filter(event => {
        const eventDate = new Date(event.date.replace(' ', 'T'));
        return eventDate > now;
    }).map(event => ({
        ...event,
        formattedDate: new Date(event.date.replace(' ', 'T')).toLocaleString('ru-RU'),
        daysLeft: Math.ceil((new Date(event.date.replace(' ', 'T')) - now) / (1000 * 60 * 60 * 24))
    }));
}

// Проверка задания 5
const events = [
    { id: 1, name: 'Встреча с клиентом', date: '2026-06-20 14:00:00' },
    { id: 2, name: 'Совещание в офисе', date: '2026-06-30 09:00:00' },
    { id: 3, name: 'Запуск проекта', date: '2026-08-05 10:00:00' },
    { id: 4, name: 'День рождения сотрудника', date: '2026-07-10 00:00:00' },
    { id: 5, name: 'Отпуск', date: '2026-12-25 00:00:00' }
];

const upcomingEvents = getUpcomingEvents(events);
console.log('\n=== Задание 5 ===');
console.log('Все события:');
events.forEach(event => {
    console.log(`  - ${event.name}: ${event.date}`);
});
console.log('\nПредстоящие события (ещё не наступили):');
if (upcomingEvents.length === 0) {
    console.log('  Нет предстоящих событий');
} else {
    upcomingEvents.forEach(event => {
        console.log(`  - ${event.name}: ${event.formattedDate} (осталось ${event.daysLeft} дней)`);
    });
}