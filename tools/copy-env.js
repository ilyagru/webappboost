const fs = require('fs')

// File .env will be created or overwritten by default.
fs.copyFile('.env.example', '.env', (error) => {
  if (error) {
    throw error
  }
  console.log('Success .env was copied from .env.example')
})
