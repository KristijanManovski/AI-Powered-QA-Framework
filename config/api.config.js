const config = {
  baseURL: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',

  endpoints: {
    posts: '/posts',
    singlePost: (id) => `/posts/${id}`,
    userPosts: (userId) => `/posts?userId=${userId}`
  }
};

module.exports = { config };
