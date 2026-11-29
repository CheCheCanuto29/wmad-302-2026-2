
import axios from 'axios';

const API_URL = 'https://vercel.app';

// TODO 17: Dynamic Endpoint Interpolation
export const getRandomQuote = async (selectedTag = null) => {

  const endpoint = `${API_URL}/quotes/random${
    selectedTag ? `?tags=${encodeURIComponent(selectedTag)}` : ''
  }`;

  try {

    // TODO 18: Asynchronous Request Handling
    const response = await axios.get(endpoint);

    const data = response.data;

    return {
      text: data.quote,
      author: data.author,
      tags: data.tags
    };

  } catch {

    // TODO 19: Fallback quote
    return {
      text: 'Keep learning and never give up on your dreams.',
      author: 'Unknown Author',
      tags: ['inspiration']
    };

  }
};

// TODO 20: Retrieve available tags
export const getTags = async () => {

  try {

    const response = await axios.get(`${API_URL}/tags`);

    return response.data;

  } catch {

    return [];

  }
};
