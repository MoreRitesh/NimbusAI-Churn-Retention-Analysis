SELECT
p.plan_tier,
COUNT(DISTINCT s.customer_id) active_customers,
ROUND(AVG(s.mrr_usd),2) avg_monthly_revenue,
ROUND(
COUNT(t.ticket_id)::numeric /
NULLIF(COUNT(DISTINCT s.customer_id),0)/6
,2) tickets_per_customer_per_month
FROM nimbus.subscriptions s
JOIN nimbus.plans p
ON s.plan_id=p.plan_id
LEFT JOIN nimbus.support_tickets t
ON s.customer_id=t.customer_id
WHERE s.status='active'
GROUP BY p.plan_tier
ORDER BY p.plan_tier;




SELECT p.plan_tier, s.customer_id, s.mrr_usd*12 AS lifetime_value, RANK() OVER (PARTITION BY p.plan_tier ORDER BY s.mrr_usd DESC) AS customer_rank FROM nimbus.subscriptions s JOIN nimbus.plans p ON s.plan_id = p.plan_id;


WITH sub_history AS (SELECT customer_id, plan_id, LAG(plan_id) OVER (PARTITION BY customer_id ORDER BY start_date) AS prev_plan FROM nimbus.subscriptions) SELECT customer_id, prev_plan, plan_id AS current_plan FROM sub_history WHERE prev_plan > plan_id;


SELECT DATE_TRUNC('month', start_date) AS month, plan_id, COUNT(*) AS new_subscriptions, ROUND(AVG(CASE WHEN status='cancelled' THEN 1 ELSE 0 END)::numeric,2) AS churn_rate FROM nimbus.subscriptions GROUP BY 1,2 ORDER BY 1;


SELECT column_name
FROM information_schema.columns
WHERE table_schema='nimbus'
AND table_name='customers';

SELECT c1.customer_id, c1.contact_name, c2.customer_id, c2.contact_name FROM nimbus.customers c1 JOIN nimbus.customers c2 ON c1.customer_id < c2.customer_id AND split_part(c1.contact_email,'@',2)=split_part(c2.contact_email,'@',2) AND LEFT(LOWER(c1.contact_name),5)=LEFT(LOWER(c2.contact_name),5);

SELECT
industry,
COUNT(*) AS total_customers,
SUM(CASE WHEN churned_at IS NOT NULL THEN 1 ELSE 0 END) AS churned_customers,
ROUND(
SUM(CASE WHEN churned_at IS NOT NULL THEN 1 ELSE 0 END)::numeric
/ COUNT(*), 2
) AS churn_rate
FROM nimbus.customers
GROUP BY industry
ORDER BY churn_rate DESC;


SELECT
category,
COUNT(*) AS total_tickets,
SUM(CASE WHEN escalated='true' THEN 1 ELSE 0 END) AS escalated_tickets,
ROUND(
SUM(CASE WHEN escalated='true' THEN 1 ELSE 0 END)::numeric
/ COUNT(*),2
) AS escalation_rate
FROM nimbus.support_tickets
GROUP BY category
ORDER BY escalation_rate DESC;


SELECT
country_name,
COUNT(DISTINCT s.customer_id) customers,
ROUND(SUM(s.mrr_usd),2) total_mrr
FROM nimbus.subscriptions s
JOIN nimbus.customers c
ON s.customer_id = c.customer_id
GROUP BY country_name
ORDER BY total_mrr DESC
LIMIT 10;


SELECT
DATE_TRUNC('month', start_date) AS month,
ROUND(SUM(mrr_usd),2) AS monthly_mrr
FROM nimbus.subscriptions
GROUP BY DATE_TRUNC('month', start_date)
ORDER BY month;