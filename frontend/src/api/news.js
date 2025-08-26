import client from './client';

export const fetchNews = async () => {
  const response = await client.get('/news');
  return response.data;
};

export const fetchNewsScores = async () => {
  const response = await client.get('/news/scores');
  return response.data;
};