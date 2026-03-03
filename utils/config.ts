// utils/config.ts
export const config = {
  baseUrl:    process.env.BASE_URL  || 'https://www.demoblaze.com',
  apiUrl:     process.env.API_URL   || 'https://api.demoblaze.com',
  headless:   process.env.HEADLESS  !== 'false',
  slowMo:     Number(process.env.SLOWMO)   || 0,
  timeout:    Number(process.env.TIMEOUT)  || 30_000,

  credentials: {
    username: process.env.TEST_USER     || 'testuser',
    password: process.env.TEST_PASSWORD || 'test',
  },
};
