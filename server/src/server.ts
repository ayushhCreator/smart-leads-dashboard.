import 'dotenv/config'
import mongoose from 'mongoose'
import app from './app'

const PORT = parseInt(process.env['PORT'] ?? '5000', 10)
const MONGODB_URI = process.env['MONGODB_URI'] ?? 'mongodb://localhost:27017/smart-leads'

const start = async (): Promise<void> => {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    // Seed admin user if not exists
    await seedAdmin()

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`🚀 Server running on http://0.0.0.0:${PORT}`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

async function seedAdmin(): Promise<void> {
  const { User } = await import('./models/User')
  const { hashPassword } = await import('./utils/bcrypt')
  const { UserRole } = await import('./types')

  const adminEmail = 'admin@smartleads.com'
  const existing = await User.findOne({ email: adminEmail })
  if (!existing) {
    const hashedPwd = await hashPassword('Admin@1234')
    await User.create({
      name: 'Admin User',
      email: adminEmail,
      password: hashedPwd,
      role: UserRole.Admin,
    })
    console.log('👤 Admin user seeded: admin@smartleads.com / Admin@1234')
  }
}

void start()
