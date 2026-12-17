// 2.Большое практическое задание Реестр оборудования: от хеш-функции до открытой адресации
class Equipment {
    constructor(id, name, room, status) {
        this.id = id;         // Уникальный инвентарный номер ключ
        this.name = name;     // Наименование
        this.room = room;     // Аудитория
        this.status = status; // Состояние (исправен, в ремонте, списан)
    }
}


class ChainingHashTable {
    constructor(size = 7) {
        this.size = size;
        // массив из size пустых массивов 
        this.buckets = Array.from({ length: size }, () => []);
    }

    
    hash(key) {
        let hashValue = 0;
        const prime = 31; // Простое число 
        for (let i = 0; i < key.length; i++) {
            hashValue = (hashValue * prime + key.charCodeAt(i)) % this.size;
        }
        return hashValue;
    }

   
    insert(equipment) {
        const index = this.hash(equipment.id);
        const bucket = this.buckets[index];

        
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i].id === equipment.id) {
                bucket[i] = equipment;
                return;
            }
        }
        
        bucket.push(equipment);
    }

   
    search(id) {
        const index = this.hash(id);
        const bucket = this.buckets[index];
        for (const item of bucket) {
            if (item.id === id) return item;
        }
        return null;
    }

    
    delete(id) {
        const index = this.hash(id);
        const bucket = this.buckets[index];
        const itemIndex = bucket.findIndex(item => item.id === id);
        if (itemIndex !== -1) {
            bucket.splice(itemIndex, 1);
            return true;
        }
        return false;
    }

    
    print() {
        this.buckets.forEach((bucket, index) => {
            const itemsStr = bucket.length > 0
                ? bucket.map(e => `[${e.id}: ${e.name}, ауд. ${e.room}]`).join(" -> ")
                : "пусто";
            console.log(`Бакет ${index}: ${itemsStr}`);
        });
    }
}


class LinearProbingHashTable {
    constructor(size = 7) {
        this.size = size;
        this.table = new Array(size).fill(null);
        this.DELETED = { isDeleted: true }; // Специальный маркер для удаленных ячеек
    }

    hash(key) {
        let hashValue = 0;
        const prime = 31;
        for (let i = 0; i < key.length; i++) {
            hashValue = (hashValue * prime + key.charCodeAt(i)) % this.size;
        }
        return hashValue;
    }

    
    insert(equipment) {
        const startIndex = this.hash(equipment.id);

        for (let i = 0; i < this.size; i++) {
            const index = (startIndex + i) % this.size;
            const current = this.table[index];

            
            if (current === null || current === this.DELETED) {
                this.table[index] = equipment;
                return true;
            }
            
            if (current.id === equipment.id) {
                this.table[index] = equipment;
                return true;
            }
        }
        console.log(`Ошибка: Таблица переполнена! Не удалось добавить ${equipment.id}`);
        return false;
    }

   
    search(id) {
        const startIndex = this.hash(id);

        for (let i = 0; i < this.size; i++) {
            const index = (startIndex + i) % this.size;
            const current = this.table[index];

            
            if (current === null) return null;

           
            if (current !== this.DELETED && current.id === id) {
                return current;
            }
        }
        return null;
    }

    
    delete(id) {
        const startIndex = this.hash(id);

        for (let i = 0; i < this.size; i++) {
            const index = (startIndex + i) % this.size;
            const current = this.table[index];

            if (current === null) return false;
            if (current !== this.DELETED && current.id === id) {
                this.table[index] = this.DELETED;
                return true;
            }
        }
        return false;
    }

    print() {
        this.table.forEach((item, index) => {
            if (item === null) {
                console.log(`Ячейка ${index}: пусто`);
            } else if (item === this.DELETED) {
                console.log(`Ячейка ${index}: <УДАЛЕНО>`);
            } else {
                console.log(`Ячейка ${index}: [${item.id}: ${item.name} (${item.status})]`);
            }
        });
    }
}


const items = [
    new Equipment("INV-101", "Проектор Epson", "304", "исправен"),
    new Equipment("INV-102", "Ноутбук Lenovo", "210", "исправен"),
    new Equipment("INV-108", "Принтер HP", "105", "в ремонте"),
    new Equipment("INV-115", "Интерактивная доска", "304", "исправен"),
    new Equipment("INV-204", "Коммутатор Cisco", "Серверная", "исправен")
];

console.log("=== 1. ЗАКРЫТАЯ АДРЕСАЦИЯ (МЕТОД ЦЕПОЧЕК) ===");
const chainingTable = new ChainingHashTable(5); 
items.forEach(item => chainingTable.insert(item));
chainingTable.print();

console.log("\nПоиск INV-108:", chainingTable.search("INV-108"));
console.log("Удаляем INV-108...");
chainingTable.delete("INV-108");
console.log("Поиск INV-108 после удаления:", chainingTable.search("INV-108"));

console.log("\n=== 2. ОТКРЫТАЯ АДРЕСАЦИЯ (ЛИНЕЙНОЕ ПРОБИРОВАНИЕ) ===");
const linearTable = new LinearProbingHashTable(7);
items.forEach(item => linearTable.insert(item));
linearTable.print();

console.log("\nУдаляем INV-102 (ставим маркер DELETED)...");
linearTable.delete("INV-102");
linearTable.print();
console.log("Проверяем, что поиск остальных элементов (например, INV-204) не сломался:", linearTable.search("INV-204"));