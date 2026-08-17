# Node.js Weather & Geocoding Service

> **Classification**: Node.js API Integration Project  
> **Core Concepts**: Asynchronous Control Flow, Multi-Stage API Chaining, HTTP Networking, Error Handling

---

## 1. Project Overview

This project is a command-line weather forecasting utility built with **Node.js**. It demonstrates **asynchronous API chaining**: resolving human-readable location queries (country or city names) into geographic coordinates through a geocoding service, and subsequently querying a weather forecasting service to return current atmospheric conditions.

---

## 2. Architecture & Request Lifecycle

```
[Terminal Input: Country/City]
               │
               ▼
      app.js (Entry Point)
               │
               ▼ (Step 1: Geocoding Request)
    geocode.js (Location Resolution)
               │
               ├─► [Error] ➔ Terminate with diagnostic message
               └─► [Success] ➔ { latitude, longitude, locationName }
                                      │
                                      ▼ (Step 2: Weather Forecast Request)
                            forecast.js (Meteorological Data)
                                      │
                                      ├─► [Error] ➔ Terminate with API error
                                      └─► [Success] ➔ Formatted Temperature & Conditions
```

---

## 3. Key Features

* **Multi-Stage API Orchestration**: Seamlessly feeds coordinates from Step 1 into Step 2 using callback functions.
* **Terminal Parameter Extraction**: Extracts target location directly from `process.argv[2]` with input presence checks.
* **Comprehensive Error Handling**: Isolates low-level network connectivity failures from application-level API error responses.

---

## 4. Technology Stack

* **Runtime**: Node.js (JavaScript ES6+)
* **HTTP Client**: [Request](https://www.npmjs.com/package/request) (`v2.88.2`) — Handles outbound HTTP/HTTPS requests with automatic JSON parsing.
* **APIs Integrated**:
  * Geocoding API (Latitude / Longitude coordinate translation).
  * Weather Forecast API (Real-time temperature and climate conditions).

---

## 5. Project Structure

```
task-nodel.js-2/
├── app.js              # Application entry point & orchestration logic
├── data1/
│   ├── geocode.js      # Geocoding service module
│   └── forecast.js     # Weather forecast service module
├── package.json        # Dependencies and project metadata
└── README.md           # Documentation
```

---

## 6. Installation & Execution

### Prerequisites
* Node.js >= 14.0.0

### Setup
```bash
# 1. Clone repository
git clone https://github.com/eslamgomaa01/task-nodel.js-2.git
cd task-nodel.js-2

# 2. Install dependencies
npm install
```

### Running the Utility
```bash
# Query weather for Egypt
node app.js "Egypt"

# Query weather for London
node app.js "London"

# Missing parameter check
node app.js
# Output: Please provide a country name in the terminal.
```

---

## 7. Key Takeaways & Demonstrated Skills

* Orchestrating dependent asynchronous HTTP requests using Node.js callbacks.
* Handling external API data transformations and extracting nested response objects.
* Designing modular service components (`geocode.js`, `forecast.js`) with clear responsibility boundaries.

---

## Author

**Eslam Gomaa**
* **GitHub**: [@eslamgomaa01](https://github.com/eslamgomaa01)
* **LinkedIn**: [eslam-gomaa](https://www.linkedin.com/in/eslam-gomaa-b886b3213/)
