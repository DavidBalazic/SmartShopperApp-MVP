# 🛒 ShopScraper

**ShopScraper** is a data collection service responsible for scraping product data from online shops and sending it to the **ProductService** via **gRPC**.

## 🚀 Overview

This service automates the process of collecting up-to-date product information from multiple sources, such as supermarket websites.  
It extracts relevant product details (e.g., name, price, category) and communicates them efficiently to the `ProductService` using gRPC.

## 🧑‍💻 Development Setup

1. **Install dependencies**
```bash
   poetry install
```

2. **Run the scraper**
```bash
   poetry run python src/data/fetch_spar_data.py
```

3. **Preprocess the Data**
```bash
   poetry run python src/data/preprocess_spar_data.py
```

4. **Save reuslts into ProductService database**
```bash
   poetry run python -m src.scripts.send_products --store spar
```