// Permite que Jest entienda la sintaxis import/export (ES Modules).
// La app de React (react-scripts) ignora este archivo.
module.exports = {
  presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
};
