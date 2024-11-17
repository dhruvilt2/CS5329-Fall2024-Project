import os
import psycopg2
import pandas as pd

# User input for database connection parameters
db_params = {
    "dbname": input("Enter the database name: "),
    "user": input("Enter the database username: "),
    "password": input("Enter the database password: "),
    "host": "localhost",  # Assuming localhost; modify if needed
    "port": 5432  # Default PostgreSQL port; modify if needed
}

# Schema name input
schema_name = input("Enter the schema name (press Enter for default schema): ")
if not schema_name:
    schema_name = "public"  # Default schema

# File names
csv_filename = "Syntheic_Dataset_TriageSystem.csv"
cleaned_csv_filename = "cleaned_Syntheic_Dataset_TriageSystem.csv"

# Step 1: Check for the CSV file in the current directory
current_directory = os.path.dirname(os.path.abspath(__file__))  # Get the current working directory
csv_path = os.path.join(current_directory, csv_filename)

if not os.path.isfile(csv_path):
    raise FileNotFoundError(f"File '{csv_filename}' not found in the current directory: {current_directory}")

print(f"File '{csv_filename}' found at: {csv_path}")

# Step 2: Load and preprocess the CSV
# Load the CSV into a pandas DataFrame
data = pd.read_csv(csv_path)

# Preprocessing: No changes to "Potential for Deterioration" since it's kept as a string
# Save the cleaned CSV
cleaned_csv_path = os.path.join(current_directory, cleaned_csv_filename)
data.to_csv(cleaned_csv_path, index=False)
print(f"Cleaned CSV saved to {cleaned_csv_path}")

# Step 3: Connect to PostgreSQL
conn = psycopg2.connect(**db_params)
cursor = conn.cursor()

# Step 4: Create the schema if not exists
cursor.execute(f"CREATE SCHEMA IF NOT EXISTS {schema_name};")
conn.commit()
print(f"Schema '{schema_name}' ensured.")

# Step 5: Create the necessary PostgreSQL tables
cursor.execute(f"""
CREATE TABLE IF NOT EXISTS {schema_name}.RawData (
    patient_id INT,
    patient_name VARCHAR(255),
    sex VARCHAR(10),
    emergency_type VARCHAR(255),
    esi_level INT,
    heart_rate INT,
    blood_pressure VARCHAR(20),
    respiratory_rate INT,
    oxygen_levels INT,
    consciousness_score INT,
    signs_of_distress BOOLEAN,
    signs_of_bleeding_or_shock BOOLEAN,
    potential_for_deterioration VARCHAR(50),
    phone VARCHAR(20),
    marital_status VARCHAR(50),
    address TEXT,
    children INT,
    spouse VARCHAR(255),
    insurance_status VARCHAR(50),
    insurance_provider VARCHAR(255),
    smoker BOOLEAN,
    non_alcoholic BOOLEAN,
    pain_level INT,
    mobility_status VARCHAR(255),
    cognitive_state VARCHAR(255),
    age INT,
    temperature FLOAT,
    recent_hospital_visits INT,
    check_in_time TIMESTAMP,
    insurance_category VARCHAR(50)
);
""")
conn.commit()
print("Table created successfully.")

# Step 6: Load the cleaned CSV into the PostgreSQL table
with open(cleaned_csv_path, 'r') as file:
    cursor.copy_expert(f"COPY {schema_name}.RawData FROM STDIN WITH CSV HEADER DELIMITER ','", file)

conn.commit()
print("Data loaded into RawData table.")

# Step 7: Populate normalized tables
# Create the normalized tables
cursor.execute(f"""
CREATE TABLE IF NOT EXISTS {schema_name}.Patients (
    patient_id INT PRIMARY KEY,
    patient_name VARCHAR(255),
    sex VARCHAR(10),
    address TEXT,
    phone VARCHAR(20),
    marital_status VARCHAR(50),
    children INT,
    spouse VARCHAR(255),
    smoker BOOLEAN,
    non_alcoholic BOOLEAN
);

CREATE TABLE IF NOT EXISTS {schema_name}.EmergencyDetails (
    emergency_id SERIAL PRIMARY KEY,
    patient_id INT REFERENCES {schema_name}.Patients(patient_id),
    emergency_type VARCHAR(255),
    esi_level INT,
    pain_level INT,
    cognitive_state VARCHAR(255),
    mobility_status VARCHAR(255),
    signs_of_distress BOOLEAN,
    signs_of_bleeding_or_shock BOOLEAN,
    potential_for_deterioration VARCHAR(50),
    check_in_time TIMESTAMP
);

CREATE TABLE IF NOT EXISTS {schema_name}.Vitals (
    vital_id SERIAL PRIMARY KEY,
    patient_id INT REFERENCES {schema_name}.Patients(patient_id),
    heart_rate INT,
    blood_pressure VARCHAR(20),
    respiratory_rate INT,
    oxygen_levels INT,
    consciousness_score INT,
    temperature FLOAT,
    recent_hospital_visits INT
);

CREATE TABLE IF NOT EXISTS {schema_name}.Insurance (
    insurance_id SERIAL PRIMARY KEY,
    patient_id INT REFERENCES {schema_name}.Patients(patient_id),
    insurance_status VARCHAR(50),
    insurance_provider VARCHAR(255),
    insurance_category VARCHAR(50)
);
""")
conn.commit()
print("Normalized tables created successfully.")

# Insert data into normalized tables
cursor.execute(f"""
INSERT INTO {schema_name}.Patients (patient_id, patient_name, sex, address, phone, marital_status, children, spouse, smoker, non_alcoholic)
SELECT DISTINCT patient_id, patient_name, sex, address, phone, marital_status, children, spouse, smoker, non_alcoholic
FROM {schema_name}.RawData;
""")

cursor.execute(f"""
INSERT INTO {schema_name}.EmergencyDetails (patient_id, emergency_type, esi_level, pain_level, cognitive_state, mobility_status, signs_of_distress, signs_of_bleeding_or_shock, potential_for_deterioration, check_in_time)
SELECT DISTINCT patient_id, emergency_type, esi_level, pain_level, cognitive_state, mobility_status, signs_of_distress, signs_of_bleeding_or_shock, potential_for_deterioration, check_in_time
FROM {schema_name}.RawData;
""")

cursor.execute(f"""
INSERT INTO {schema_name}.Vitals (patient_id, heart_rate, blood_pressure, respiratory_rate, oxygen_levels, consciousness_score, temperature, recent_hospital_visits)
SELECT DISTINCT patient_id, heart_rate, blood_pressure, respiratory_rate, oxygen_levels, consciousness_score, temperature, recent_hospital_visits
FROM {schema_name}.RawData;
""")

cursor.execute(f"""
INSERT INTO {schema_name}.Insurance (patient_id, insurance_status, insurance_provider, insurance_category)
SELECT DISTINCT patient_id, insurance_status, insurance_provider, insurance_category
FROM {schema_name}.RawData;
""")

conn.commit()
print("Data inserted into normalized tables.")

# Close the connection
cursor.close()
conn.close()
