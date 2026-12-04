import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPlus, FiEdit2, FiTrash2, FiLogOut, FiUser,
  FiPackage, FiStar, FiGrid, FiX, FiSave, FiEye
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { useProjects } from '../../context/ProjectContext';
import { projectService } from '../../services';
import Lanyard from '../../components/ui/Lanyard';
import toast from 'react-hot-toast';
import styles from './AdminDashboard.module.css';

/* ─── Project Form Modal ─── */
const EMPTY_FORM = {
  title: '', description: '', shortDescription: '', tags: '',
  category: 'fullstack', githubLink: '', liveLink: '',
  thumbnail: '', featured: false, status: 'published', order: 0
};

const ProjectModal = ({ project, onClose, onSave }) => {
  const [form, setForm] = useState(project ? {
    ...project,
    tags: project.tags.join(', ')
  } : EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      toast.error('Title and description are required');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        order: parseInt(form.order) || 0
      };
      await onSave(payload);
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={styles.modalOverlay} onClick={onClose} role="dialog" aria-modal="true" aria-label="Project form">
      <motion.div
        className={styles.modal}
        onClick={e => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ duration: 0.3 }}
      >
        <div className={styles.modalHeader}>
          <h2 className={styles.modalTitle}>{project ? 'Edit Project' : 'New Project'}</h2>
          <button onClick={onClose} className={styles.closeBtn} aria-label="Close modal" id="modal-close-btn">
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.modalForm} noValidate>
          <div className={styles.formGrid}>
            <div className={styles.fgFull}>
              <label className={styles.fl} htmlFor="proj-title">Title *</label>
              <input id="proj-title" name="title" value={form.title} onChange={handleChange} className={styles.fi} placeholder="Project title" required />
            </div>
            <div className={styles.fgFull}>
              <label className={styles.fl} htmlFor="proj-short">Short Description</label>
              <input id="proj-short" name="shortDescription" value={form.shortDescription} onChange={handleChange} className={styles.fi} placeholder="One-liner summary" maxLength={200} />
            </div>
            <div className={styles.fgFull}>
              <label className={styles.fl} htmlFor="proj-desc">Description *</label>
              <textarea id="proj-desc" name="description" value={form.description} onChange={handleChange} className={`${styles.fi} ${styles.ta}`} placeholder="Full description..." rows={4} required />
            </div>
            <div>
              <label className={styles.fl} htmlFor="proj-cat">Category</label>
              <select id="proj-cat" name="category" value={form.category} onChange={handleChange} className={styles.fi}>
                {['fullstack','frontend','backend','mobile','ai','other'].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={styles.fl} htmlFor="proj-status">Status</label>
              <select id="proj-status" name="status" value={form.status} onChange={handleChange} className={styles.fi}>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div>
              <label className={styles.fl} htmlFor="proj-github">GitHub URL</label>
              <input id="proj-github" name="githubLink" value={form.githubLink} onChange={handleChange} className={styles.fi} placeholder="https://github.com/..." />
            </div>
            <div>
              <label className={styles.fl} htmlFor="proj-live">Live URL</label>
              <input id="proj-live" name="liveLink" value={form.liveLink} onChange={handleChange} className={styles.fi} placeholder="https://..." />
            </div>
            <div className={styles.fgFull}>
              <label className={styles.fl} htmlFor="proj-tags">Tags (comma-separated)</label>
              <input id="proj-tags" name="tags" value={form.tags} onChange={handleChange} className={styles.fi} placeholder="React, Spring Boot, PostgreSQL" />
            </div>
            <div>
              <label className={styles.fl} htmlFor="proj-order">Display Order</label>
              <input id="proj-order" name="order" type="number" value={form.order} onChange={handleChange} className={styles.fi} min={0} />
            </div>
            <div className={styles.checkRow}>
              <input id="proj-featured" name="featured" type="checkbox" checked={form.featured} onChange={handleChange} className={styles.checkbox} />
              <label htmlFor="proj-featured" className={styles.checkLabel}>Mark as Featured</label>
            </div>
          </div>

          <div className={styles.modalActions}>
            <button type="button" onClick={onClose} className={styles.cancelBtn} id="modal-cancel-btn">Cancel</button>
            <button type="submit" className={styles.saveBtn} disabled={saving} id="modal-save-btn">
              {saving ? <span className={styles.spinner} /> : <FiSave size={16} />}
              {saving ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

/* ─── Main Dashboard ─── */
const AdminDashboard = () => {
  const { admin, logout } = useAuth();
  const { projects, isLoading, fetchProjects, createProject, updateProject, deleteProject } = useProjects();
  const [stats, setStats] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('welcome');
  const displayName = !admin?.name || admin.name === 'Portfolio Admin' ? 'Parthasarathy' : admin.name;

  useEffect(() => {
    fetchProjects({ status: 'all' });
    loadStats();
  }, [fetchProjects]);

  const loadStats = async () => {
    try {
      const data = await projectService.getStats();
      setStats(data);
    } catch (_) {}
  };

  const handleCreate = async (data) => {
    await createProject(data);
    toast.success('Project created!');
    loadStats();
  };

  const handleUpdate = async (data) => {
    await updateProject(editingProject._id, data);
    toast.success('Project updated!');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project? This cannot be undone.')) return;
    setDeletingId(id);
    try {
      await deleteProject(id);
      toast.success('Project deleted');
      loadStats();
    } catch (err) {
      toast.error('Delete failed');
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out');
  };

  const filtered = projects.filter(p =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={styles.dashboard}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <span className={styles.logoMark}>&lt;</span>
          admin
          <span className={styles.logoDot}>.</span>
          <span className={styles.logoMark}>/&gt;</span>
        </div>

        <nav className={styles.sidebarNav}>
          <button
            onClick={() => setActiveTab('welcome')}
            className={`${styles.navItem} ${activeTab === 'welcome' ? styles.navItemActive : ''}`}
            style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }}
          >
            <FiUser size={18} /> Welcome Hero
          </button>
          <button
            onClick={() => setActiveTab('projects')}
            className={`${styles.navItem} ${activeTab === 'projects' ? styles.navItemActive : ''}`}
            style={{ width: '100%', border: 'none', background: 'none', textAlign: 'left' }}
          >
            <FiGrid size={18} /> Manage Projects
          </button>
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.adminInfo}>
            <div className={styles.adminAvatar}>
              <FiUser size={16} />
            </div>
            <div>
              <p className={styles.adminName}>{displayName}</p>
              <p className={styles.adminEmail}>{admin?.email}</p>
            </div>
          </div>
          <button
            className={styles.logoutBtn}
            onClick={handleLogout}
            id="admin-logout-btn"
            aria-label="Logout"
          >
            <FiLogOut size={16} />
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className={styles.main} style={activeTab === 'welcome' ? { padding: '20px 24px' } : undefined}>
        {activeTab === 'welcome' ? (
          <div className={styles.welcomeHeroContainer}>
            {/* Interactive 3D Lanyard Card Section at the top */}
            <div className={styles.welcomeLanyardContainer}>
              <Lanyard 
                position={[0, 0, 15]} 
                gravity={[0, -30, 0]} 
                name="Parthasarathy" 
                role="Java Developer" 
                avatarUrl="/avatar.jpg" 
              />
            </div>

            {/* Welcome Text, Stats, and Shortcuts below the lanyard */}
            <div className={styles.welcomeTextSection}>
              <h1 className={styles.welcomeTitle}>
                Welcome back, <span className="gradient-text">{displayName}</span>!
              </h1>
              <p className={styles.welcomeDesc}>
                You are currently logged in with full administrative privileges. Grab, swing, and throw your custom interactive 3D secure ID card!
              </p>

              {/* Stats row inside welcome */}
              {stats && (
                <div className={styles.statsRow} style={{ marginTop: '10px', marginBottom: '32px' }}>
                  {[
                    { icon: FiPackage, label: 'Total Projects', value: stats.total || 0, color: '#00e5ff' },
                    { icon: FiStar, label: 'Featured', value: stats.featured || 0, color: '#ff9f1c' },
                    { icon: FiEye, label: 'Published', value: stats.total || 0, color: '#00e676' },
                  ].map(({ icon: Icon, label, value, color }) => (
                    <div key={label} className={styles.statCard}>
                      <div className={styles.statIcon} style={{ background: `${color}18`, color }}>
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className={styles.statValue}>{value}</p>
                        <p className={styles.statLabel}>{label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <p className={styles.shortcutsTitle}>Quick Shortcuts</p>
              <div className={styles.shortcutsRow}>
                <button
                  className={styles.shortcutCard}
                  onClick={() => setActiveTab('projects')}
                  id="welcome-shortcut-manage"
                >
                  <FiGrid size={16} /> Manage Projects
                </button>
                <button
                  className={styles.shortcutCard}
                  onClick={() => { setEditingProject(null); setShowModal(true); }}
                  id="welcome-shortcut-add"
                >
                  <FiPlus size={16} /> Add New Project
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Top bar */}
            <div className={styles.topBar}>
              <div>
                <h1 className={styles.pageTitle}>Projects</h1>
                <p className={styles.pageSubtitle}>Manage your portfolio projects</p>
              </div>
              <button
                className={styles.addBtn}
                onClick={() => { setEditingProject(null); setShowModal(true); }}
                id="admin-add-project-btn"
              >
                <FiPlus size={18} /> Add Project
              </button>
            </div>

            {/* Search */}
            <div className={styles.searchRow}>
              <input
                id="admin-search"
                type="search"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className={styles.searchInput}
              />
            </div>

            {/* Table */}
            <div className={styles.tableWrap}>
              {isLoading ? (
                <div className={styles.loadingState}>
                  {Array(4).fill(0).map((_, i) => (
                    <div key={i} className="skeleton" style={{ height: 64, borderRadius: 8, marginBottom: 8 }} />
                  ))}
                </div>
              ) : (
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Status</th>
                      <th>Featured</th>
                      <th>Tags</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {filtered.map((project) => (
                        <motion.tr
                          key={project._id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className={styles.tableRow}
                        >
                          <td>
                            <div className={styles.projTitle}>{project.title}</div>
                            <div className={styles.projDesc}>
                              {project.shortDescription || project.description.slice(0, 60) + '...'}
                            </div>
                          </td>
                          <td>
                            <span className="tag">{project.category}</span>
                          </td>
                          <td>
                            <span className={`${styles.statusBadge} ${project.status === 'published' ? styles.published : styles.draft}`}>
                              {project.status}
                            </span>
                          </td>
                          <td>
                            {project.featured && <FiStar size={16} style={{ color: '#ff9f1c' }} />}
                          </td>
                          <td>
                            <div className={styles.tagsList}>
                              {project.tags.slice(0, 3).map(t => <span key={t} className="tag">{t}</span>)}
                              {project.tags.length > 3 && <span className="tag">+{project.tags.length - 3}</span>}
                            </div>
                          </td>
                          <td>
                            <div className={styles.actionBtns}>
                              <button
                                className={styles.editBtn}
                                onClick={() => { setEditingProject(project); setShowModal(true); }}
                                aria-label={`Edit ${project.title}`}
                                id={`edit-proj-${project._id}`}
                              >
                                <FiEdit2 size={15} />
                              </button>
                              <button
                                className={styles.deleteBtn}
                                onClick={() => handleDelete(project._id)}
                                disabled={deletingId === project._id}
                                aria-label={`Delete ${project.title}`}
                                id={`delete-proj-${project._id}`}
                              >
                                <FiTrash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                    {filtered.length === 0 && (
                      <tr>
                        <td colSpan={6} className={styles.emptyRow}>
                          {searchQuery ? 'No projects match your search.' : 'No projects yet. Add your first one!'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </main>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <ProjectModal
            project={editingProject}
            onClose={() => { setShowModal(false); setEditingProject(null); }}
            onSave={editingProject ? handleUpdate : handleCreate}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminDashboard;
