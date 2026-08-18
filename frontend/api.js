/**
 * IdeaAPI - Data Access & CRUD Service Layer
 * 
 * This file encapsulates all data fetching and mutation logic.
 * Currently backed by browser localStorage.
 * 
 * To connect a real backend API later, only this file needs to be modified
 * (e.g. replacing localStorage calls with fetch() or axios requests).
 */

const STORAGE_KEY = 'idea_board_items';

// Initial seed data used when no data exists yet
const SAMPLE_IDEAS = [
  {
    id: 'sample-1',
    title: 'Natural Language Search & Filtering',
    status: 'Considering',
    description: 'Allow users to search across their records using natural conversational queries rather than rigid exact keyword matches.',
    createdAt: 1718000000000
  },
  {
    id: 'sample-2',
    title: 'Dark Mode & Theme Customization',
    status: 'Selected',
    description: 'Provide an eye-friendly dark mode option with customizable accent colors to enhance working in low light environments.',
    createdAt: 1718100000000
  },
  {
    id: 'sample-3',
    title: 'Weekly Automated Progress Digest',
    status: 'New',
    description: 'Send a concise summary email every Monday morning showing top accomplishments and upcoming milestone dates.',
    createdAt: 1718200000000
  }
];

// Helper to get raw array from localStorage
function _loadFromStorage() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_IDEAS));
    return [...SAMPLE_IDEAS];
  }
  try {
    return JSON.parse(stored) || [];
  } catch (e) {
    console.error('Failed to parse ideas from localStorage', e);
    return [];
  }
}

// Helper to save raw array to localStorage
function _saveToStorage(ideas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
}

// The API interface used by the UI layer
const IdeaAPI = {
  /**
   * Fetch all ideas
   * @returns {Promise<Array>} List of ideas
   */
  async getAll() {
    const ideas = _loadFromStorage();
    return ideas;
  },

  /**
   * Fetch a single idea by ID
   * @param {string} id
   * @returns {Promise<Object|null>}
   */
  async getById(id) {
    const ideas = _loadFromStorage();
    return ideas.find(item => item.id === id) || null;
  },

  /**
   * Create a new idea
   * @param {Object} ideaData - { title, status, description }
   * @returns {Promise<Object>} Created idea object
   */
  async create(ideaData) {
    const ideas = _loadFromStorage();
    const newIdea = {
      id: 'idea-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
      title: ideaData.title,
      status: ideaData.status || 'New',
      description: ideaData.description,
      createdAt: Date.now()
    };
    ideas.unshift(newIdea);
    _saveToStorage(ideas);
    return newIdea;
  },

  /**
   * Update an existing idea
   * @param {string} id - Idea ID
   * @param {Object} updateData - { title, status, description }
   * @returns {Promise<Object|null>} Updated idea object
   */
  async update(id, updateData) {
    const ideas = _loadFromStorage();
    let updatedIdea = null;

    const updatedList = ideas.map(item => {
      if (item.id === id) {
        updatedIdea = {
          ...item,
          title: updateData.title !== undefined ? updateData.title : item.title,
          status: updateData.status !== undefined ? updateData.status : item.status,
          description: updateData.description !== undefined ? updateData.description : item.description
        };
        return updatedIdea;
      }
      return item;
    });

    _saveToStorage(updatedList);
    return updatedIdea;
  },

  /**
   * Delete an idea by ID
   * @param {string} id - Idea ID
   * @returns {Promise<boolean>} True if deleted
   */
  async delete(id) {
    const ideas = _loadFromStorage();
    const filteredList = ideas.filter(item => item.id !== id);
    _saveToStorage(filteredList);
    return true;
  }
};
