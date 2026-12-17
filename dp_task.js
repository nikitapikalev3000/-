// 4. Привести программное решение одной из 5 задач, ответить на дополнительные вопросы преподавателя по коду
function countSequences(n) {
    if (n === 0) return 1;
    if (n === 1) return 2;

    const dp = new Array(n + 1);
    dp[1] = 2; // "0", "1"
    dp[2] = 3; // "00", "01", "10"

    for (let i = 3; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}

const n = 4;
console.log(`Количество последовательностей длины ${n}:`, countSequences(n)); 