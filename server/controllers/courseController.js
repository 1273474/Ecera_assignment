const Course = require('../models/Course');

// POST /api/courses - admin only
const createCourse = async (req, res, next) => {
  try {
    const { title, description, category, instructorName, duration, price, thumbnail } = req.body;

    if (!title || !description || !instructorName || price === undefined) {
      return res.status(400).json({ message: 'please fill all required fields' });
    }

    const course = await Course.create({
      title,
      description,
      category,
      instructorName,
      duration,
      price,
      thumbnail
    });

    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
};

// GET /api/courses
const getCourses = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { instructorName: { $regex: search, $options: 'i' } }
      ];
    }

    if (category) {
      query.category = category;
    }

    const courses = await Course.find(query).sort({ createdAt: -1 });
    res.json(courses);
  } catch (err) {
    next(err);
  }
};

// GET /api/courses/:id
const getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'course not found' });
    }
    res.json(course);
  } catch (err) {
    next(err);
  }
};

// PUT /api/courses/:id - admin only
const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'course not found' });
    }

    const fields = ['title', 'description', 'category', 'instructorName', 'duration', 'price', 'thumbnail'];
    fields.forEach(field => {
      if (req.body[field] !== undefined) {
        course[field] = req.body[field];
      }
    });

    await course.save();
    res.json(course);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/courses/:id - admin only
const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'course not found' });
    }

    await course.deleteOne();
    res.json({ message: 'course deleted' });
  } catch (err) {
    next(err);
  }
};

module.exports = { createCourse, getCourses, getCourseById, updateCourse, deleteCourse };
