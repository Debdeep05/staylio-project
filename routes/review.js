const express = require("express");
const router = express.Router({mergeParams:true}); // match parent id to child
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError");
const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const{validateReview,isLoggedIn,isReviewAuthor} = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");

//Review Route
//post route
router.post("/",isLoggedIn,validateReview,wrapAsync(reviewController.createReview));

// Delete Review  route
router.delete("/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview));

module.exports = router;