// 1.«Диспетчер заявок службы поддержки»
class Ticket {
    constructor(id, title, priority) {
        this.id = id;             // Уникальный ID 
        this.title = title;       // Описание проблемы
        this.priority = priority; // Приоритет 
    }
}

class TreeNode {
    constructor(ticket) {
        this.ticket = ticket;
        this.left = null;  // Левый потомок 
        this.right = null; // Правый потомок 
    }
}


class TicketBST {
    constructor() {
        this.root = null;
    }

    insert(ticket) {
        const newNode = new TreeNode(ticket);
        if (!this.root) {
            this.root = newNode;
            return;
        }
        this._insertNode(this.root, newNode);
    }

    _insertNode(node, newNode) {
        if (newNode.ticket.id < node.ticket.id) {
            if (!node.left) node.left = newNode;
            else this._insertNode(node.left, newNode);
        } else if (newNode.ticket.id > node.ticket.id) {
            if (!node.right) node.right = newNode;
            else this._insertNode(node.right, newNode);
        } else {
            node.ticket = newNode.ticket;
        }
    }

    search(id) {
        return this._searchNode(this.root, id);
    }

    _searchNode(node, id) {
        if (!node) return null;
        if (id === node.ticket.id) return node.ticket;
        return id < node.ticket.id
            ? this._searchNode(node.left, id)
            : this._searchNode(node.right, id);
    }

    delete(id) {
        this.root = this._deleteNode(this.root, id);
    }

    _deleteNode(node, id) {
        if (!node) return null;

        if (id < node.ticket.id) {
            node.left = this._deleteNode(node.left, id);
            return node;
        } else if (id > node.ticket.id) {
            node.right = this._deleteNode(node.right, id);
            return node;
        } else {
            if (!node.left && !node.right) return null;
            if (!node.left) return node.right;
            if (!node.right) return node.left;

            let minRight = node.right;
            while (minRight.left) {
                minRight = minRight.left;
            }
            node.ticket = minRight.ticket;
            node.right = this._deleteNode(node.right, minRight.ticket.id);
            return node;
        }
    }

    preOrder(node = this.root, res = []) {
        if (node) {
            res.push(node.ticket);
            this.preOrder(node.left, res);
            this.preOrder(node.right, res);
        }
        return res;
    }

    inOrder(node = this.root, res = []) {
        if (node) {
            this.inOrder(node.left, res);
            res.push(node.ticket);
            this.inOrder(node.right, res);
        }
        return res;
    }

    postOrder(node = this.root, res = []) {
        if (node) {
            this.postOrder(node.left, res);
            this.postOrder(node.right, res);
            res.push(node.ticket);
        }
        return res;
    }

    levelOrder() {
        const res = [];
        if (!this.root) return res;
        const queue = [this.root];
        while (queue.length > 0) {
            const current = queue.shift();
            res.push(current.ticket);
            if (current.left) queue.push(current.left);
            if (current.right) queue.push(current.right);
        }
        return res;
    }

    getHeight(node = this.root) {
        if (!node) return 0;
        return 1 + Math.max(this.getHeight(node.left), this.getHeight(node.right));
    }

    getSize(node = this.root) {
        if (!node) return 0;
        return 1 + this.getSize(node.left) + this.getSize(node.right);
    }

    isValidBST(node = this.root, min = -Infinity, max = Infinity) {
        if (!node) return true;
        if (node.ticket.id <= min || node.ticket.id >= max) return false;
        return (
            this.isValidBST(node.left, min, node.ticket.id) &&
            this.isValidBST(node.right, node.ticket.id, max)
        );
    }
}


class MaxTicketHeap {
    constructor() {
        this.heap = [];
    }

    buildHeap(tickets) {
        this.heap = [...tickets];
        for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
            this.heapifyDown(this.heap, this.heap.length, i);
        }
    }

    heapifyDown(arr, n, i) {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;

        if (left < n && arr[left].priority > arr[largest].priority) {
            largest = left;
        }
        if (right < n && arr[right].priority > arr[largest].priority) {
            largest = right;
        }

        if (largest !== i) {
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            this.heapifyDown(arr, n, largest);
        }
    }

    extractMax() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();

        const max = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.heapifyDown(this.heap, this.heap.length, 0);
        return max;
    }

    heapSort() {
        const arr = [...this.heap];
        const n = arr.length;

        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            this.heapifyDown(arr, n, i);
        }

        for (let i = n - 1; i > 0; i--) {
            [arr[0], arr[i]] = [arr[i], arr[0]];
            this.heapifyDown(arr, i, 0);
        }

        return arr;
    }
}


console.log("=== 1. СОЗДАНИЕ БИНАРНОГО ДЕРЕВА ПОИСКА (BST) ===");
const bst = new TicketBST();
const initialTickets = [
    new Ticket(50, "Не работает принтер в бухгалтерии", 3),
    new Ticket(30, "Забыли пароль от почты", 2),
    new Ticket(70, "Упал главный сервер БД!", 10),
    new Ticket(20, "Заменить батарейку в мышке", 1),
    new Ticket(40, "Установить VS Code на новый ПК", 4),
    new Ticket(60, "Пропадает Wi-Fi на 2 этаже", 7),
    new Ticket(80, "Сломался кондиционер в серверной", 9)
];

initialTickets.forEach(t => bst.insert(t));

console.log("Проверка свойств BST:", bst.isValidBST() ? "Дерево корректно" : "Ошибка!");
console.log(`Количество заявок (узлов): ${bst.getSize()}, Высота дерева: ${bst.getHeight()}`);

console.log("\n=== 2. ПОИСК И УДАЛЕНИЕ В BST ===");
console.log("Поиск заявки ID 60:", bst.search(60));
console.log("Удаляем заявку ID 30 (у нее 2 потомка: 20 и 40)...");
bst.delete(30);
console.log("Симметричный обход (In-Order, по возрастанию ID):", bst.inOrder().map(t => `#${t.id}(приор:${t.priority})`).join(" -> "));

console.log("\n=== 3. ОСТАЛЬНЫЕ ОБХОДЫ ДЕРЕВА ===");
console.log("Прямой (Pre-Order):", bst.preOrder().map(t => t.id).join(", "));
console.log("Обратный (Post-Order):", bst.postOrder().map(t => t.id).join(", "));
console.log("Уровневый (Level-Order):", bst.levelOrder().map(t => t.id).join(", "));

console.log("\n=== 4. ДВОИЧНАЯ КУЧА (ОЧЕРЕДЬ ПРИОРИТЕТОВ) ===");
const heap = new MaxTicketHeap();
heap.buildHeap(bst.inOrder());
console.log("Массив кучи (корень — самый срочный):", heap.heap.map(t => `#${t.id}[приор:${t.priority}]`).join(", "));

const urgent = heap.extractMax();
console.log(`Взяли в работу самую срочную заявку: #${urgent.id} "${urgent.title}" (Приоритет: ${urgent.priority})`);

console.log("\n=== 5. ИТОГОВЫЙ ОТЧЕТ (СОРТИРОВКА КУЧЕЙ / HEAP SORT) ===");
const sortedReport = heap.heapSort();
sortedReport.reverse().forEach((t, index) => {
    console.log(`${index + 1}. [Приоритет ${t.priority}] Заявка #${t.id}: ${t.title}`);
});