// 3. «Маршруты кампуса: от основных понятий графа до алгоритма Флойда—Уоршелла»
class CampusGraph {
    constructor(buildings) {
        this.buildings = buildings; // Список названий вершин
        this.n = buildings.length;
        // Мапа для быстрого получения индекса по названию здания
        this.indexMap = new Map();
        buildings.forEach((name, idx) => this.indexMap.set(name, idx));

        
        this.adjList = new Map();
        buildings.forEach(b => this.adjList.set(b, []));

        
        this.adjMatrix = Array.from({ length: this.n }, (_, i) =>
            Array.from({ length: this.n }, (_, j) => (i === j ? 0 : Infinity))
        );
    }

    
    addRoute(from, to, minutes) {
        const i = this.indexMap.get(from);
        const j = this.indexMap.get(to);

        // список смежности
        this.adjList.get(from).push({ node: to, weight: minutes });
        this.adjList.get(to).push({ node: from, weight: minutes });

        // матрица смежности
        this.adjMatrix[i][j] = minutes;
        this.adjMatrix[j][i] = minutes;
    }

   
    bfs(start) {
        const visited = new Set([start]);
        const queue = [start];
        const order = [];

        while (queue.length > 0) {
            const current = queue.shift();
            order.push(current);

            for (const neighbor of this.adjList.get(current)) {
                if (!visited.has(neighbor.node)) {
                    visited.add(neighbor.node);
                    queue.push(neighbor.node);
                }
            }
        }
        return order;
    }

   
    dfs(start, visited = new Set(), order = []) {
        visited.add(start);
        order.push(start);

        for (const neighbor of this.adjList.get(start)) {
            if (!visited.has(neighbor.node)) {
                this.dfs(neighbor.node, visited, order);
            }
        }
        return order;
    }

  
    dijkstra(start) {
        const distances = {};
        const visited = new Set();

        this.buildings.forEach(b => (distances[b] = Infinity));
        distances[start] = 0;

        while (visited.size < this.n) {
            
            let closestNode = null;
            let shortestDist = Infinity;

            for (const b of this.buildings) {
                if (!visited.has(b) && distances[b] < shortestDist) {
                    shortestDist = distances[b];
                    closestNode = b;
                }
            }

            if (closestNode === null) break;
            visited.add(closestNode);

            
            for (const neighbor of this.adjList.get(closestNode)) {
                const newDist = distances[closestNode] + neighbor.weight;
                if (newDist < distances[neighbor.node]) {
                    distances[neighbor.node] = newDist;
                }
            }
        }
        return distances;
    }

    floydWarshall() {
        const dist = this.adjMatrix.map(row => [...row]);

        for (let k = 0; k < this.n; k++) {
            for (let i = 0; i < this.n; i++) {
                for (let j = 0; j < this.n; j++) {
                    if (dist[i][k] + dist[k][j] < dist[i][j]) {
                        dist[i][j] = dist[i][k] + dist[k][j];
                    }
                }
            }
        }
        return dist;
    }

    //вывод матрицы в консоль
    printMatrix(matrix) {
        const header = "Корпус\t\t" + this.buildings.map(b => b.slice(0, 7)).join("\t");
        console.log(header);
        matrix.forEach((row, i) => {
            const rowStr = row.map(val => (val === Infinity ? "∞" : val)).join("\t");
            console.log(`${this.buildings[i].padEnd(12, " ")}\t${rowStr}`);
        });
    }
}


const buildings = [
    "Главный",
    "ЛабКорпус",
    "Библиотека",
    "Столовая",
    "Общежитие"
];

const campus = new CampusGraph(buildings);

// Добавляем пешеходные маршруты 
campus.addRoute("Главный", "ЛабКорпус", 4);
campus.addRoute("Главный", "Библиотека", 2);
campus.addRoute("Библиотека", "ЛабКорпус", 1); 
campus.addRoute("Библиотека", "Столовая", 5);
campus.addRoute("ЛабКорпус", "Столовая", 3);
campus.addRoute("Столовая", "Общежитие", 6);
campus.addRoute("ЛабКорпус", "Общежитие", 10);

console.log("=== 1. МАТРИЦА СМЕЖНОСТИ (ПРЯМЫЕ ДОРОЖКИ В МИНУТАХ) ===");
campus.printMatrix(campus.adjMatrix);

console.log("\n=== 2. ОБХОДЫ ГРАФА ОТ ГЛАВНОГО КОРПУСА ===");
console.log("В ширину (BFS):", campus.bfs("Главный").join(" -> "));
console.log("В глубину (DFS):", campus.dfs("Главный").join(" -> "));

console.log("\n=== 3. АЛГОРИТМ ДЕЙКСТРЫ (ОТ ОБЩЕЖИТИЯ ДО ВСЕХ КОРПУСОВ) ===");
const fromDorm = campus.dijkstra("Общежитие");
for (const [building, time] of Object.entries(fromDorm)) {
    console.log(`Общежитие -> ${building}: ${time} мин.`);
}

console.log("\n=== 4. АЛГОРИТМ ФЛОЙДА—УОРШЕЛЛА (МАТРИЦА КРАТЧАЙШИХ ПУТЕЙ МЕЖДУ ВСЕМИ ЗДАНИЯМИ) ===");
const allPairsShortest = campus.floydWarshall();
campus.printMatrix(allPairsShortest);