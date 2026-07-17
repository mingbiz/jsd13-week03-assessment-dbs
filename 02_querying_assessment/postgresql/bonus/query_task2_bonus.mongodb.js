// Task 2 Bonus: Kitchen Staff Contact List
// The manager has a last-minute change to the kitchen prep schedule and needs to notify
// all cooks as soon as possible. They need the full names of every staff member
// whose role is 'Cook' so they can be contacted directly.
//
// The dataset is identical in MongoDB — the same business insight can be retrieved.
//
// Hint: Write a query on the staff collection to find the first_name and last_name
// of all documents where the role is 'Cook'.

// ---------------------------------------------------------------
// Your thinking process (required)
// ---------------------------------------------------------------
// Before writing your query, explain in your own words how you
// interpreted the task, what data you need, which collection(s)
// are involved, and what MongoDB concepts you plan to use.
// Write in English or Thai. Do not skip this step.
//
// Your thinking:I have to use the chrome-burger-db database and query the orders collection to find all documents where the staff_name is "Jane Doe". 
//I will use the find() method to filter the documents and project only the order_date and total_price fields, excluding the _id field from the results.
//
use ("chrome-burger-db");
db.staff.find(
  { role: "Cook" },
  { _id:0, first_name: 1, last_name: 1 }
);