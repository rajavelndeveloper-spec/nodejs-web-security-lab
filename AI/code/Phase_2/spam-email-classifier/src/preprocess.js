function preprocessText(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .trim()
    .split(/\s+/);
}

module.exports = preprocessText;