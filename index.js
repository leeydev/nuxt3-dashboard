const express = require('express');
const app = express();
app.get('/', (req, res) => res.json({message:'nuxt3-dashboard running',version:'1.0.0'}));
app.listen(3000, () => console.log('nuxt3-dashboard listening'));
module.exports = app;
