export const parseArguments = () => {
  // Captura argumentos ignorando node y index.js
  const args = process.argv.slice(2);

  // Destructuring
  const [method, endpoint, ...params] = args;

  return {
    method: method?.toUpperCase(),
    endpoint,
    params
  };
};