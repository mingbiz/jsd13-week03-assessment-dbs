// Task 2: Shift Activity Report
// Jane Doe has an upcoming performance review and the manager wants to look at her order history
// ahead of the meeting. They only need to see when each order was placed and what it was worth —
// no other details are required for this particular review.
//
// Hint: Write a query to find all orders handled by the staff member "Jane Doe".
// Your query should only return the order_date and total_price fields for these orders.

// Bonus: The dataset is identical in the PostgreSQL database, meaning the same business insight can be retrieved.
// Write the equivalent query for PostgreSQL. See query_task2_bonus.sql

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking: I need to query the orders collection in the chrome-burger-db database to find all orders handled by the staff member "Jane Doe". 
// I will use the find() method to filter the documents based on the staff_name field and project only the order_date and total_price fields, excluding the _id field from the results.

use ("chrome-burger-db");
db.orders.find(
  { first_name: "Jane", last_name: "Doe" },
  { _id: 0, order_date: 1, total_price: 1 }
);
