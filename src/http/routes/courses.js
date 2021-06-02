'use strict';
const express = require('express');
const courses = require('../../repos/courses');
const { rating, enrollmentCount } = require('../../services/catalog');
module.exports = function (store) {
  const router = express.Router();
  router.get('/:id', (req, res) => {
    const c = courses.get(store, Number(req.params.id));
    if (!c) return res.status(404).json({ error: 'not found' });
    res.json({ course: c, rating: rating(store, c.id), enrollments: enrollmentCount(store, c.id) });
  });
  return router;
};
