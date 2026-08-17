# Node.js Weather & Geocoding Utility

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D14.0.0-339933.svg?logo=node.js&logoColor=white)](https://nodejs.org/)
[![REST API](https://img.shields.io/badge/API-REST%20Integration-orange.svg)](#technologies-used)

## Overview
A Node.js utility demonstrating asynchronous API chaining. The application accepts a location name from terminal arguments, resolves the geographic coordinates (latitude and longitude) via a geocoding API, and then fetches real-time weather conditions for that exact location.

---

## Features
* **Asynchronous API Chaining**: Coordinates fetched from the geocoding service are passed directly to the weather forecast endpoint.
* **Terminal Input Parsing**: Reads target country or city directly from `process.argv`.
* **Error Handling**: Gracefully handles network failures, invalid location queries, and missing parameters.

---

## Technologies Used
* **JavaScript (Node.js)**
* **Request Module** (HTTP request handler)
* **Geocoding & Weather REST APIs**

---

## Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/eslamgomaa01/task-nodel.js-2.git
   cd task-nodel.js-2
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

---

## Usage Example

Run the application and specify the desired country or city:

```bash
node app.js "Egypt"
```

```bash
node app.js "London"
```

---

## What I Learned
* Asynchronous control flow and callback handling in Node.js.
* Multi-stage API consumption and data transformation.
* Command-line argument parsing and environmental handling.

---

## Author
**Eslam Gomaa**
* **GitHub**: [@eslamgomaa01](https://github.com/eslamgomaa01)
* **LinkedIn**: [eslam-gomaa](https://www.linkedin.com/in/eslam-gomaa-b886b3213/)
