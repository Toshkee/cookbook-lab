const express = require('express');
const router = express.Router();
const User = require('../models/user.js');


router.get('/users/:userId/foods', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).send('User not found');
    }
    res.render('foods/index.ejs', { 
      user: user,
      foods: user.pantry,
      currentUser: req.session.user
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


router.get('/users/:userId/foods/new', (req, res) => {
  
  if (req.params.userId !== req.session.user._id) {
    return res.redirect(`/users/${req.session.user._id}/foods`);
  }
  res.render('foods/new.ejs', { 
    currentUser: req.session.user
  });
});


router.post('/users/:userId/foods', async (req, res) => {
  try {
   
    if (req.params.userId !== req.session.user._id) {
      return res.redirect(`/users/${req.session.user._id}/foods`);
    }

    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).send('User not found');
    }
    
    user.pantry.push({ name: req.body.name });
    await user.save();
    
    res.redirect(`/users/${req.params.userId}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


router.get('/users/:userId/foods/:itemId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).send('User not found');
    }
    
    const foodItem = user.pantry.id(req.params.itemId);
    if (!foodItem) {
      return res.status(404).send('Food item not found');
    }
    
    res.render('foods/show.ejs', { 
      user: user,
      food: foodItem,
      currentUser: req.session.user
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


router.get('/users/:userId/foods/:itemId/edit', async (req, res) => {
  try {
   
    if (req.params.userId !== req.session.user._id) {
      return res.redirect(`/users/${req.session.user._id}/foods`);
    }

    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).send('User not found');
    }
    
    const foodItem = user.pantry.id(req.params.itemId);
    if (!foodItem) {
      return res.status(404).send('Food item not found');
    }
    
    res.render('foods/edit.ejs', { 
      user: user,
      food: foodItem,
      currentUser: req.session.user
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


router.put('/users/:userId/foods/:itemId', async (req, res) => {
  try {
    // Check if the user is updating their own pantry
    if (req.params.userId !== req.session.user._id) {
      return res.redirect(`/users/${req.session.user._id}/foods`);
    }

    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).send('User not found');
    }
    
    const foodItem = user.pantry.id(req.params.itemId);
    if (!foodItem) {
      return res.status(404).send('Food item not found');
    }
    
    foodItem.name = req.body.name;
    await user.save();
    
    res.redirect(`/users/${req.params.userId}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


router.delete('/users/:userId/foods/:itemId', async (req, res) => {
  try {
    
    if (req.params.userId !== req.session.user._id) {
      return res.redirect(`/users/${req.session.user._id}/foods`);
    }

    const user = await User.findById(req.params.userId);
    if (!user) {
      return res.status(404).send('User not found');
    }
    
    user.pantry.id(req.params.itemId).deleteOne();
    await user.save();
    
    res.redirect(`/users/${req.params.userId}/foods`);
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});


router.get('/users', async (req, res) => {
  try {
    const users = await User.find({});
    res.render('users/index.ejs', { 
      users: users,
      currentUser: req.session.user
    });
  } catch (error) {
    console.log(error);
    res.redirect('/');
  }
});

module.exports = router;