const mongoose = require('mongoose'); //connnect mongoDB with nodejs
const slugify = require('slugify');
const tourSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'must have a name'],
      unique: true,
      trim: true,
      maxlength: [40, ' A tour name must have less or equal than 40 characters'],
      minlength: [10, ' A tour name must have more or equal than 10 characters'],
    },
    duration: {
      type: Number,
      required: [true, ' a tour must have duration '],
    },
    maxGroupSize: {
      type: Number,
      required: [true, ' a tour must have group size'],
    },
    difficulty: {
      type: String,
      required: [true, ' a tour must have a difficulty'],
      enum: {
        values: ['easy', 'medium', 'difficult'],
        message:'For Difficulty please wirte : easy or medium or difficult'
      },
    },
    ratingsAverage: {
      type: Number,
      default: 4.5,
      min: [1, 'Rating must be above 1'],
      max: [5, 'Rating must be below 5'],
    },
    ratingsQuantity: {
      type: Number,
      default: 0,
    },
    price: {
      type: Number,
      required: [true, 'must have a Price'],
    },
    priceDiscount: Number,
    summary: {
      type: String,
      trim: true, // this is cutting white space
      required: [true, ' a tour must have a description'],
    },

    slug: {
      type: String,
    },
    description: {
      type: String,
      trim: true,
    },
    imageCover: {
      type: String,
      required: [true, 'a tour must have a image Cover'],
    },
    images: [String],
    createdAt: {
      type: Date,
      default: Date.now(),
    },

    startDates: [Date],
    secretTour: {
      type: Boolean,
      default: false,
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

tourSchema.virtual('durationWeek').get( function() {
  return this.duration / 7;
});

// Document middleware
// for this middleware we use create() or save () yane when we create document
tourSchema.pre('save', function(next){
  this.slug = slugify( this.name , {lower:true});
  next();
})
// tourSchema.pre('save', function (next) {
//  console.log('will save document')
//   next();
// });

// tourSchema.post('save', function (doc, next) {
//   console.log(doc)
//   next();
// });


//Query middleware
// for this middleware we use types of find(); yane when we want to get all or some document.
tourSchema.pre(/^find/ , function(next){
 this.find({ secretTour: {$ne: true}});
 this.start = Date.now();
  next();
});

tourSchema.post(/^find/ , function(docs , next){ 
  console.log(`Query took ${Date.now() - this.start}  milliseconds!`);
  // console.log(docs);
  next();
});

// aggregate middleware 
tourSchema.pre('aggregate' , function(next){
 this.pipeline().unshift({
    $match:{ secretTour:{$ne:true}}
  }); 
  console.log(this.pipeline());
  next();
});

  

const Tour = mongoose.model('Tour', tourSchema);

module.exports = Tour;
