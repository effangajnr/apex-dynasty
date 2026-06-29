const { fetchAllStructures, fetchStructureById, addStructure, editStructure, removeStructure } = require('./feeStructures.service');

const getAllStructures = async (req, res, next) => {
  try {
    const { school_id } = req.query;
    const structures = await fetchAllStructures(school_id);
    res.status(200).json({ success: true, data: structures });
  } catch (err) {
    next(err);
  }
};

const getStructureById = async (req, res, next) => {
  try {
    const structure = await fetchStructureById(req.params.id);
    res.status(200).json({ success: true, data: structure });
  } catch (err) {
    next(err);
  }
};

const createStructure = async (req, res, next) => {
  try {
    const structure = await addStructure(req.body);
    res.status(201).json({ success: true, data: structure });
  } catch (err) {
    next(err);
  }
};

const updateStructure = async (req, res, next) => {
  try {
    const structure = await editStructure(req.params.id, req.body);
    res.status(200).json({ success: true, data: structure });
  } catch (err) {
    next(err);
  }
};

const deleteStructure = async (req, res, next) => {
  try {
    await removeStructure(req.params.id);
    res.status(200).json({ success: true, message: 'Fee structure deleted successfully' });
  } catch (err) {
    next(err);
  }
};

module.exports = { getAllStructures, getStructureById, createStructure, updateStructure, deleteStructure };