const bcrypt = require('bcrypt')
const pool   = require('../src/config/db')

async function run() {
  const updates = [
    { email: 'superadmin@apexdynasty.edu.ng', password: 'superadmin'  },
    { email: 'admin@apexdynasty.edu.ng',       password: 'admin'       },
    { email: 'principal@apexdynasty.edu.ng',   password: 'Password123' },
    { email: 'teacher1@apexdynasty.edu.ng',    password: 'Password123' },
    { email: 'teacher2@apexdynasty.edu.ng',    password: 'Password123' },
    { email: 'admin2@apexdynasty.edu.ng',      password: 'Password123' },
    { email: 'principal2@apexdynasty.edu.ng',  password: 'Password123' },
  ]

  for (const u of updates) {
    const hash = await bcrypt.hash(u.password, 10)
    await pool.query(
      'UPDATE users SET password_hash = $1 WHERE email = $2',
      [hash, u.email]
    )
    console.log(`✓ ${u.email}`)
  }

  console.log('\nAll passwords updated!')
  process.exit(0)
}

run().catch(err => { console.error(err); process.exit(1) })