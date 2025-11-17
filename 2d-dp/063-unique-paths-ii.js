// TODO: Redo this solution, not optimal
var uniquePathsWithObstacles = function(obstacleGrid) {
    const dp = {};
    const lastColumn = obstacleGrid[0].length - 1;
    const lastLine = obstacleGrid.length - 1;

    function backtrack(i, j) {
        if (i > lastLine || j > lastColumn) {
            return 0;
        }

        if (obstacleGrid[i][j] === 1) {
            return 0;
        }

        if (i === lastLine && j === lastColumn) {
            return 1;
        }

        const key = `${i},${j}`;
        if (dp[key] !== undefined) {
            return dp[key];
        }

        dp[key] = backtrack(i + 1, j) + backtrack(i, j + 1);
        return dp[key];
    }

    return backtrack(0, 0);
};
