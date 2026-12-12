
export const actionLogger = (storeAPI) => (next) => (action) => {
  console.log("Redux Action:", action.type);

  const result = next(action);

  console.log("Updated Redux State:", storeAPI.getState());

  return result;
};
