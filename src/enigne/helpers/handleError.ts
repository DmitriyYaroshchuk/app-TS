export function handleStorageError (error: unknown) : never {
    if (error instanceof SyntaxError) {
        console.error('❌ Ошибка парсинга JSON: данные в localStorage повреждены.');
    }
    else if (error instanceof DOMException) {

        if (error.name === 'QuotaExceededError') {
            console.error('❌ Переполнено localStorage: невозможно сохранить данные.');
        }
        else if (error.name === 'SecurityError') {
            console.error('❌ Доступ к localStorage запрещён политикой безопасности.');
        }
        else {
            console.error(`❌ DOMException: ${error.name}`);
        }
    }
    else {
        console.error('❌ Неизвестная ошибка при работе с localStorage:', error);
    }
    throw error;
}