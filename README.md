# PostgreSQL Triage System

This script processes a synthetic triage system dataset, loads it into a PostgreSQL database, and normalizes the data into separate tables for efficient storage and querying.

## Prerequisites

1. **Python Environment**:
   - Ensure you have Python 3.6+ installed.
   - Install the required Python libraries:
     ```bash
     pip install psycopg2 pandas
     ```

2. **PostgreSQL Database**:
   - A running PostgreSQL instance.
   - Credentials for the database.

3. **Dataset**:
   - Place the synthetic dataset (`Syntheic_Dataset_TriageSystem.csv`) in the same directory as this script.

## Features

- Validates the existence of the dataset file.
- Cleans and saves the dataset to a new CSV.
- Creates tables in PostgreSQL:
  - `RawData` (denormalized data from the dataset).
  - Normalized tables:
    - `Patients`
    - `EmergencyDetails`
    - `Vitals`
    - `Insurance`
- Inserts data from `RawData` into normalized tables.

## Usage

### 1. Database Setup
Make sure you have your database credentials ready:
- **Database Name**
- **Schema Name** (optional, defaults to `public`)
- **Username**
- **Password**

### 2. Run the Script
1. Save the script to a file (e.g., `triage_system.py`).
2. Execute the script:
   ```bash
   python triage_system.py