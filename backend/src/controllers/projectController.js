const { projectDB } = require('../config/db');
const { sendSuccess, sendError } = require('../utils/responseFormatter');

// GET /api/projects — public
exports.getProjects = async (req, res, next) => {
  try {
    const { category, featured, status = 'published' } = req.query;

    const filter = { status };
    if (category && category !== 'all') filter.category = category;
    if (featured === 'true') filter.featured = true;

    const projects = projectDB.findAll(filter);

    sendSuccess(res, 200, 'Projects retrieved', {
      projects,
      pagination: { total: projects.length, page: 1, limit: projects.length, pages: 1 }
    });
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/:id
exports.getProject = async (req, res, next) => {
  try {
    const project = projectDB.findById(req.params.id);
    if (!project) return sendError(res, 404, 'Project not found');
    sendSuccess(res, 200, 'Project retrieved', { project });
  } catch (error) {
    next(error);
  }
};

// POST /api/projects — protected
exports.createProject = async (req, res, next) => {
  try {
    if (!req.body.title || !req.body.description) {
      return sendError(res, 400, 'Title and description are required');
    }
    const project = projectDB.create({
      ...req.body,
      tags: Array.isArray(req.body.tags) ? req.body.tags : [],
      featured: req.body.featured === true || req.body.featured === 'true',
      status: req.body.status || 'published',
      order: parseInt(req.body.order) || 0
    });
    sendSuccess(res, 201, 'Project created successfully', { project });
  } catch (error) {
    next(error);
  }
};

// PUT /api/projects/:id — protected
exports.updateProject = async (req, res, next) => {
  try {
    const project = projectDB.update(req.params.id, {
      ...req.body,
      tags: Array.isArray(req.body.tags) ? req.body.tags : (req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : []),
      featured: req.body.featured === true || req.body.featured === 'true',
    });
    if (!project) return sendError(res, 404, 'Project not found');
    sendSuccess(res, 200, 'Project updated successfully', { project });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/projects/:id — protected
exports.deleteProject = async (req, res, next) => {
  try {
    const deleted = projectDB.delete(req.params.id);
    if (!deleted) return sendError(res, 404, 'Project not found');
    sendSuccess(res, 200, 'Project deleted successfully');
  } catch (error) {
    next(error);
  }
};

// GET /api/projects/admin/stats — protected
exports.getStats = async (req, res, next) => {
  try {
    const stats = projectDB.stats();
    sendSuccess(res, 200, 'Stats retrieved', stats);
  } catch (error) {
    next(error);
  }
};
