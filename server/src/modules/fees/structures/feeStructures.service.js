const { getAllStructures, getStructureById, createStructure, updateStructure, deleteStructure } = require('./feeStructures.model');

const fetchAllStructures = async (school_id) => {
  return await getAllStructures(school_id);
};

const fetchStructureById = async (id) => {
  const structure = await getStructureById(id);
  if (!structure) throw new Error('Fee structure not found');
  return structure;
};

const addStructure = async (data) => {
  return await createStructure(data);
};

const editStructure = async (id, data) => {
  const structure = await getStructureById(id);
  if (!structure) throw new Error('Fee structure not found');
  return await updateStructure(id, data);
};

const removeStructure = async (id) => {
  const structure = await getStructureById(id);
  if (!structure) throw new Error('Fee structure not found');
  await deleteStructure(id);
};

module.exports = { fetchAllStructures, fetchStructureById, addStructure, editStructure, removeStructure };