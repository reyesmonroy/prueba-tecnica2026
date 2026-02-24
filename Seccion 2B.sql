#inciso 16
Utilizo una funcion de agrupacion para resolver el problema y agrego el intervalo solicitado de tiempo
SELECT 
    u.id, 
    u.name, 
    COUNT(t.id) AS total_completadas
FROM users u
JOIN tasks t ON u.id = t.user_id
WHERE t.status = 'completed' 
  AND t.completed_at >= '2025-01-01 00:00:00' 
  AND t.completed_at <= '2025-01-31 23:59:59'
GROUP BY u.id, u.name
ORDER BY total_completadas DESC
LIMIT 2;

#inciso 17
Igualmente se utiliza dos funciones de agrupacion, ademas de realizar operaciones matematicas y palabras reservadas del gestior de base de datos
SELECT 
    priority, 
    AVG(TIMESTAMPDIFF(MINUTE, created_at, completed_at)) / 60 AS avg_lead_time_hours,
    COUNT(*) AS total_tareas
FROM tasks
WHERE status = 'DONE'
  AND completed_at IS NOT NULL
GROUP BY priority
ORDER BY avg_lead_time_hours ASC;

#inciso 18
Se usa funciones de agrupacion, toma de decision con CASE.
SELECT 
    COUNT(*) AS total_completadas,
    SUM(CASE WHEN completed_at > due_date THEN 1 ELSE 0 END) AS tareas_con_retraso,
    (SUM(CASE WHEN completed_at > due_date THEN 1 ELSE 0 END) * 100.0 / COUNT(*)) AS porcentaje_retraso
FROM tasks
WHERE status = 'DONE'
  AND completed_at IS NOT NULL;

#inciso 19
se trabajan subconsultas para disponer de los resultados obtenidos y sobre ellos realizar otra consulta
SELECT 
    id, 
    user_id, 
    title, 
    created_at,
    cantidad_duplicados
FROM (
    SELECT 
        id, 
        user_id, 
        title, 
        created_at,
        ROW_NUMBER() OVER (
            PARTITION BY user_id, title 
            ORDER BY created_at ASC
        ) AS cantidad_duplicados
    FROM tasks
) AS subquery
WHERE cantidad_duplicados > 1;
