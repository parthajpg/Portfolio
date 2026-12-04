const fs = require('fs');
const path = require('path');

const DB_DIR = path.join(__dirname, '../../data');
const ADMIN_FILE = path.join(DB_DIR, 'admins.json');
const PROJECTS_FILE = path.join(DB_DIR, 'projects.json');

// Ensure data directory exists
if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
}

// Initialize files if they don't exist
if (!fs.existsSync(ADMIN_FILE)) {
  fs.writeFileSync(ADMIN_FILE, JSON.stringify([], null, 2));
}
if (!fs.existsSync(PROJECTS_FILE)) {
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify([], null, 2));
}

const readJSON = (file) => {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch {
    return [];
  }
};

const writeJSON = (file, data) => {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
};

// Admin DB operations
const adminDB = {
  findByEmail: (email) => {
    const admins = readJSON(ADMIN_FILE);
    const cleanEmail = (email || '').trim().toLowerCase();
    return admins.find(a => a.email === cleanEmail) || null;
  },
  findById: (id) => {
    const admins = readJSON(ADMIN_FILE);
    return admins.find(a => a._id === id) || null;
  },
  create: (data) => {
    const admins = readJSON(ADMIN_FILE);
    const admin = { ...data, _id: require('uuid').v4(), createdAt: new Date().toISOString() };
    admins.push(admin);
    writeJSON(ADMIN_FILE, admins);
    return admin;
  },
  updateLastLogin: (id) => {
    const admins = readJSON(ADMIN_FILE);
    const idx = admins.findIndex(a => a._id === id);
    if (idx !== -1) {
      admins[idx].lastLogin = new Date().toISOString();
      writeJSON(ADMIN_FILE, admins);
    }
  },
  count: () => readJSON(ADMIN_FILE).length
};

// Project DB operations
const projectDB = {
  findAll: (filter = {}) => {
    let projects = readJSON(PROJECTS_FILE);
    if (filter.status && filter.status !== 'all') {
      projects = projects.filter(p => p.status === filter.status);
    }
    if (filter.category && filter.category !== 'all') {
      projects = projects.filter(p => p.category === filter.category);
    }
    if (filter.featured) {
      projects = projects.filter(p => p.featured === true);
    }
    return projects.sort((a, b) => {
      if (b.featured !== a.featured) return b.featured ? 1 : -1;
      return (a.order || 0) - (b.order || 0);
    });
  },
  findById: (id) => {
    const projects = readJSON(PROJECTS_FILE);
    return projects.find(p => p._id === id) || null;
  },
  create: (data) => {
    const projects = readJSON(PROJECTS_FILE);
    const project = {
      ...data,
      _id: require('uuid').v4(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    projects.push(project);
    writeJSON(PROJECTS_FILE, projects);
    return project;
  },
  update: (id, data) => {
    const projects = readJSON(PROJECTS_FILE);
    const idx = projects.findIndex(p => p._id === id);
    if (idx === -1) return null;
    projects[idx] = { ...projects[idx], ...data, _id: id, updatedAt: new Date().toISOString() };
    writeJSON(PROJECTS_FILE, projects);
    return projects[idx];
  },
  delete: (id) => {
    const projects = readJSON(PROJECTS_FILE);
    const idx = projects.findIndex(p => p._id === id);
    if (idx === -1) return false;
    projects.splice(idx, 1);
    writeJSON(PROJECTS_FILE, projects);
    return true;
  },
  count: (filter = {}) => projectDB.findAll(filter).length,
  stats: () => {
    const all = readJSON(PROJECTS_FILE).filter(p => p.status === 'published');
    const featured = all.filter(p => p.featured);
    const byCategory = all.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    return { total: all.length, featured: featured.length, byCategory };
  }
};

console.log('✅ File-based database initialized at:', DB_DIR);

module.exports = { adminDB, projectDB };
