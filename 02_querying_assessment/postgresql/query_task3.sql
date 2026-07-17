-- Task 3: Staff Performance Review
-- At the end of the month, the owner wants to reward the hardest-working cashiers.
-- To decide fairly, they want to see how many orders each staff member has processed,
-- with the busiest staff member appearing at the top of the list.
--
-- Hint: Write a query to find the total number of orders processed by each staff member.
-- The result should show the staff member's full name (concatenated) and their total order count,
-- ordered by the count in descending order.

-- Bonus: The dataset is identical in the MongoDB database, meaning the same business insight can be retrieved.
-- Write the equivalent query for MongoDB. See query_task3_bonus.mongodb.js

-- ---------------------------------------------------------------
-- Your thinking process (required)
-- ---------------------------------------------------------------
-- Before writing your query, explain in your own words how you
-- interpreted the task, what data you need, which table(s) are
-- involved, and what SQL concepts you plan to use.
-- Write in English or Thai. Do not skip this step.
--
-- Your thinking: I need to retrieve the total number of orders processed by each staff member. 
-- The relevant tables for this task are the Staff and Orders tables.
-- The Staff table contains columns for staff_id, first_name, last_name, and role, while the Orders table contains columns for order_id, order_date, total_price, and staff_id.
-- I will use a JOIN operation to combine the Staff and Orders tables based on the staff_id column.
-- I will then use a GROUP BY clause to group the results by staff member and a COUNT   function to calculate the total number of orders for each staff member.
-- Finally, I will concatenate the first_name and last_name columns to display the full name of each staff member and order the results by the total order count in descending order.
SELECT CONCAT(s.first_name, ' ', s.last_name) AS full_name, COUNT(o.order_id) AS total_orders
FROM Staff s
JOIN Orders o ON s.staff_id = o.staff_id
GROUP BY s.staff_id, s.first_name, s.last_name
ORDER BY total_orders DESC;     