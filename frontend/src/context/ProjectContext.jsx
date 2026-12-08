import { createContext, useContext, useState, useCallback } from 'react';
import { projectService } from '../services';
import { FALLBACK_PROJECTS } from '../data/fallbackProjects';

const ProjectContext = createContext(null);

const filterFallback = (params = {}) => {
  let list = [...FALLBACK_PROJECTS];
  if (params.category && params.category !== 'all') {
    list = list.filter((p) => p.category === params.category);
  }
  if (params.featured === 'true' || params.featured === true) {
    list = list.filter((p) => p.featured);
  }
  return list;
};

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const fetchProjects = useCallback(async (params = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await projectService.getAll(params);
      if (Array.isArray(data?.projects)) {
        setProjects(data.projects);
        setPagination(data.pagination || null);
      } else {
        // Static-host fallback (e.g. Netlify without backend API)
        const fallback = filterFallback(params);
        setProjects(fallback);
        setPagination({ total: fallback.length, page: 1, limit: fallback.length, pages: 1 });
      }
    } catch (_) {
      const fallback = filterFallback(params);
      setProjects(fallback);
      setPagination({ total: fallback.length, page: 1, limit: fallback.length, pages: 1 });
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createProject = useCallback(async (projectData) => {
    const project = await projectService.create(projectData);
    setProjects((prev) => [project, ...(Array.isArray(prev) ? prev : [])]);
    return project;
  }, []);

  const updateProject = useCallback(async (id, projectData) => {
    const updated = await projectService.update(id, projectData);
    setProjects((prev) => (Array.isArray(prev) ? prev : []).map((p) => (p._id === id ? updated : p)));
    return updated;
  }, []);

  const deleteProject = useCallback(async (id) => {
    await projectService.delete(id);
    setProjects((prev) => (Array.isArray(prev) ? prev : []).filter((p) => p._id !== id));
  }, []);

  return (
    <ProjectContext.Provider
      value={{
        projects,
        pagination,
        isLoading,
        error,
        activeCategory,
        setActiveCategory,
        fetchProjects,
        createProject,
        updateProject,
        deleteProject
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProjects must be used within ProjectProvider');
  return ctx;
};
