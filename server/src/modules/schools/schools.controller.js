const { fetchAllSchools, fetchSchoolById, editSchool } = require('./schools.service')

const getAll = async (req, res, next) => {
  try {
    const schools = await fetchAllSchools()
    res.status(200).json({ success: true, data: schools })
  } catch (err) { next(err) }
}

const getById = async (req, res, next) => {
  try {
    const school = await fetchSchoolById(req.params.id)
    res.status(200).json({ success: true, data: school })
  } catch (err) { next(err) }
}

const create = async (req, res, next) => {
  try {
    res.status(501).json({ message: 'Not implemented' })
  } catch (err) { next(err) }
}

const update = async (req, res, next) => {
  try {
    const school = await editSchool(req.params.id, req.body)
    res.status(200).json({ success: true, data: school })
  } catch (err) { next(err) }
}

const remove = async (req, res, next) => {
  try {
    res.status(501).json({ message: 'Not implemented' })
  } catch (err) { next(err) }
}

module.exports = { getAll, getById, create, update, remove }