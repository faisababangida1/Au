import Property from '../models/Property.js';

export const createProperty = async (req, res) => {
  try {
    const { title, description, price, location, images } = req.body;
    const property = await Property.create({
      title,
      description,
      price,
      location,
      images,
      owner_id: req.user.id
    });
    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllProperties = async (req, res) => {
  try {
    const { location, minPrice, maxPrice } = req.query;
    const properties = await Property.findAll({ location, minPrice, maxPrice });
    res.json(properties);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.owner_id !== req.user.id) {
      return res.status(403).json({ message: 'User not authorized' });
    }

    const updatedProperty = await Property.update(req.params.id, req.body);
    res.json(updatedProperty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    if (property.owner_id !== req.user.id) {
      return res.status(403).json({ message: 'User not authorized' });
    }

    await Property.delete(req.params.id);
    res.json({ message: 'Property removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
