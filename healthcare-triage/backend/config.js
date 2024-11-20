const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'TriageSystem',
    password: '5423',
    port: 5432,
});

module.exports = pool;