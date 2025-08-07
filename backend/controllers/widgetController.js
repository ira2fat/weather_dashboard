const Widget = require('../models/Widget');
const { getWeather } = require('../services/weatherService');

exports.getAllWidgets = async (req, res) => {
  try {
    const widgets = await Widget.find().sort({ createdAt: -1 });

    const widgetsWithWeather = await Promise.all(
      widgets.map(async widget => {
        try {
          const weather = await getWeather(widget.location);
          return { ...widget.toObject(), weather };
        } catch (error) {
          return { ...widget.toObject(), weather: { error: error.message } };
        }
      })
    );

    res.json(widgetsWithWeather);
  } catch (error) {
    console.error('Error fetching widgets:', error);
    res.status(500).json({ error: 'Failed to fetch widgets' });
  }
};

exports.getWidgetById = async (req, res) => {
    try {
        const { id } = req.params;
        await Widget.findById(id);
        
    } catch (error) {
        console.error('Error fetching widget by ID:', error);
        res.status(500).json({ error: 'Failed to fetch widget' });}
}

exports.createWidget = async (req, res) => {
  try {
    const { location } = req.body;
    if (!location) {
      return res.status(400).json({ error: 'Valid location is required' });
    }

    await getWeather(location.trim());

    const newWidget = new Widget({ location: location.trim() });
    await newWidget.save();
    res.status(201).json(newWidget);
  } catch (error) {
    console.error('Error creating widget:', error);
    
    if (error.message && error.message.includes('not found')) {
      return res.status(404).json({ error: error.message });
    }
    
    if (error.code === 11000) {
      return res.status(409).json({ error: 'Widget for this location already exists' });
    }
    
    res.status(500).json({ error: 'Failed to create widget' });
  }
};

exports.deleteWidget = async (req, res) => {
  try {
    const { id } = req.params;
    await Widget.findByIdAndDelete(id);  
    res.status(204).send();
  } catch (error) {
    console.error('Error deleting widget:', error);
    res.status(500).json({ error: 'Failed to delete widget' });
  }
};
