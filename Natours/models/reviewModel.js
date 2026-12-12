// review / rating / createdAt / ref to tour / ref to user
const mongoose = require('mongoose');
const path = require('node:path');

const reviewSchema = new mongoose.Schema(
  {
    review: {
      type: String,
      required: [true, 'Review can not be empty!!'],
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    tour: {
      type: mongoose.Schema.ObjectId,
      ref: 'Tour',
      required: [true, 'Review must belong to a tour.'],
    },
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: [true, 'Review must belong to a user'],
    },
  },
  {
    // iske bare me padho isko kyu add kiya and how can we add in the schema
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

reviewSchema.pre(/^find/, function(){
  this.populate({
    path:'tour',
    select:'name'
  }).populate({
    path:'user',
    select:'name photo'
  });
});

const Review = mongoose.model('Review', reviewSchema);

module.exports = Review;
