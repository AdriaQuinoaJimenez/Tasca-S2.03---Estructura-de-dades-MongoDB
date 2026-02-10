# Tasca S2.03 - Estructura de dades MongoDB

**Description**: This project consists of designing and implementing a NoSQL database structure for an optics store called "Cul d'Ampolla". The goal is to digitize the management of customers, glasses stock, providers, and sales, using MongoDB to optimize data retrieval based on specific user interface requirements.

## 📌 Exercise Statement

The system needs to store information about:
* **Providers**: Name, full address, NIF, phone, fax.
* **Glasses**: Brand, graduation (left/right), frame type (floating, paste, metallic), colors, price.
* **Customers**: Name, address, contact info, registration date, and who recommended them.
* **Sales**: Which employee sold the glasses and the exact date/time.

The project solves two distinct modeling challenges based on UI wireframes:
1.  **Exercise 1 (Customer View)**: Structuring data to efficiently load a customer profile with their purchase history embedded.
2.  **Exercise 2 (Product View)**: Structuring data to efficiently load a specific pair of glasses, including its provider details (embedded) and a list of customers who bought it.

## ✨ Features

* **JSON Schema Validation**: Strict typing for fields (e.g., `decimal` for prices, `enum` for frame types) ensures data integrity.
* **Data Integrity**: Mandatory fields defined during collection creation.
* **Optimized Read Patterns**: Usage of **Embedding** vs. **Referencing** based on UI requirements.
* **Docker Integration**: Full deployment and data seeding using Docker containers.

## 🛠 Technologies
* **Database**: MongoDB (running on Docker)
* **Environment**: Docker & Docker Compose
* **Scripting**: JavaScript (Mongosh), JSON
* **Tools**: MongoDB Compass (optional for visualization)

## 🚀 Installation & Execution


### 1. Prerequisites
Ensure you have Docker installed and a MongoDB container running.
```bash
docker run -d --name mongodb-docker -p 27017:27017 mongo:latest

docker cp customer_structure.js mongodb-docker:/tmp/customer_structure.js
docker cp customers.json mongodb-docker:/tmp/customers.json

docker exec -it mongodb-docker mongosh optica_db -f /tmp/customer_structure.js

docker exec -it mongodb-docker mongoimport --db optica_db --collection Customer --file /tmp/customers.json --jsonArray

## Check Exercise 1 (Customers)
docker exec -it mongodb-docker mongosh optica_db --eval "db.Customer.find().pretty()"

##🧩 Diagrams & Technical Decisions
* **Exercise 1 Strategy: Embedding Sales
Decision: In the first UI mockup, the user sees a client and their "Last Shoppings" immediately.

