
/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
class Solution{
canFinish = function (numCourses, prerequisites) {
    // 0 = no visitado, 1 = visitando (en recursión actual), 2 = visitado y sin ciclos
    const state = new Array(numCourses).fill(0);
    const graph = Array.from({ length: numCourses }, () => []);

    for (const [course, prereq] of prerequisites) {
        graph[course].push(prereq);
    }

    function hasCycle(course) {
        if (state[course] === 1) return true;  // Ciclo detectado en la ruta actual
        if (state[course] === 2) return false; // Ya verificado como libre de ciclos

        state[course] = 1; // Marcar como en camino

        for (const prereq of graph[course]) {
            if (hasCycle(prereq)) {
                return true;
            }
        }

        state[course] = 2; // Marcar como completamente explorado
        return false;
    }

    for (let i = 0; i < numCourses; i++) {
        if (hasCycle(i)) {
            return false;
        }
    }

    return true;
};
}