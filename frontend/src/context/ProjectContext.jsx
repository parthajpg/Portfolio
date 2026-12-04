import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { projectService } from '../services';

const ProjectContext = createContext(null);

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
      setProjects(data.projects);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load projects');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createProject = useCallback(async (projectData) => {
    const project = await projectService.create(projectData);
    setProjects(prev => [project, ...prev]);
    return project;
  }, []);

  const updateProject = useCallback(async (id, projectData) => {
    const updated = await projectService.update(id, projectData);
    setProjects(prev => prev.map(p => p._id === id ? updated : p));
    return updated;
  }, []);

  const deleteProject = useCallback(async (id) => {
    await projectService.delete(id);
    setProjects(prev => prev.filter(p => p._id !== id));
  }, []);

  return (
    <ProjectContext.Provider value={{
      projects, pagination, isLoading, error, activeCategory,
      setActiveCategory, fetchProjects, createProject, updateProject, deleteProject
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => {
  const ctx = useContext(ProjectContext);
  if (!ctx) throw new Error('useProjects must be used within ProjectProvider');
  return ctx;
};
