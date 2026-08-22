/**
 * IdeaAPI - Data Access & CRUD Service Layer
 * 
 * Communicates with the Express backend running at http://localhost:3000
 * using the standard browser fetch() API.
 */

// Adapt to same origin if served together, or localhost:3000 if opened directly
const API_BASE_URL = (typeof window !== 'undefined' && window.location.origin && window.location.origin.startsWith('http'))
  ? (window.location.port === '3000' ? '' : 'http://localhost:3000')
  : 'http://localhost:3000';

const IdeaAPI = {
  /**
   * Fetch all ideas
   * GET /ideas
   * @returns {Promise<Array>} List of ideas
   */
  async getAll() {
    try {
      const response = await fetch(`${API_BASE_URL}/ideas`);
      if (!response.ok) {
        throw new Error(`Failed to fetch ideas: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('IdeaAPI.getAll error:', error);
      return [];
    }
  },

  /**
   * Fetch a single idea by ID
   * GET /ideas/:id
   * @param {string} id
   * @returns {Promise<Object|null>}
   */
  async getById(id) {
    try {
      const response = await fetch(`${API_BASE_URL}/ideas/${encodeURIComponent(id)}`);
      if (!response.ok) {
        return null;
      }
      return await response.json();
    } catch (error) {
      console.error(`IdeaAPI.getById(${id}) error:`, error);
      return null;
    }
  },

  /**
   * Create a new idea
   * POST /ideas
   * @param {Object} ideaData - { title, status, description }
   * @returns {Promise<Object>} Created idea object
   */
  async create(ideaData) {
    const response = await fetch(`${API_BASE_URL}/ideas`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(ideaData)
    });

    if (!response.ok) {
      throw new Error(`Failed to create idea: ${response.statusText}`);
    }
    return await response.json();
  },

  /**
   * Update an existing idea
   * PUT /ideas/:id
   * @param {string} id - Idea ID
   * @param {Object} updateData - { title, status, description }
   * @returns {Promise<Object|null>} Updated idea object
   */
  async update(id, updateData) {
    const response = await fetch(`${API_BASE_URL}/ideas/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updateData)
    });

    if (!response.ok) {
      throw new Error(`Failed to update idea: ${response.statusText}`);
    }
    return await response.json();
  },

  /**
   * Delete an idea by ID
   * DELETE /ideas/:id
   * @param {string} id - Idea ID
   * @returns {Promise<boolean>} True if deleted
   */
  async delete(id) {
    const response = await fetch(`${API_BASE_URL}/ideas/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });

    if (!response.ok) {
      throw new Error(`Failed to delete idea: ${response.statusText}`);
    }
    return true;
  }
};
