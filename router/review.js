const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utile/wrapAsync.js");
const ExpressError = require("../utile/expressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const {validateReview,isLoggedIn,isReviewAuthor} = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");


//Review post route
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

//Delete Review route
router.delete("/:reviewId",isLoggedIn,wrapAsync(reviewController.destroyReview));

module.exports = router;