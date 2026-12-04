const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');

const DB_DIR = path.join(__dirname, '../data');
const ADMIN_FILE = path.join(DB_DIR, 'admins.json');
const PROJECTS_FILE = path.join(DB_DIR, 'projects.json');

if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });

const seed = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@portfolio.dev';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    const admin = {
      _id: uuidv4(),
      name: 'Parthasarathy',
      email: adminEmail,
      password: hashedPassword,
      role: 'superadmin',
      isActive: true,
      createdAt: new Date().toISOString()
    };

    fs.writeFileSync(ADMIN_FILE, JSON.stringify([admin], null, 2));
    console.log(`👤 Admin created: ${admin.email}`);

    const projectsData = JSON.parse(fs.readFileSync(PROJECTS_FILE, 'utf-8'));
    const projects = projectsData.map((p) => ({
      ...p,
      _id: p._id || uuidv4(),
      createdAt: p.createdAt || new Date().toISOString()
    }));

    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
    console.log(`📦 ${projects.length} sample projects created`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log(`📧 Admin Email:    ${adminEmail}`);
    console.log(`🔑 Admin Password: ${adminPassword}`);
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  }
};

seed();
