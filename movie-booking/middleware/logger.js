function logger(req, res, next) {
    const now = new Date().toLocaleString();
    console.log([]  );
    next();
}

module.exports = logger;
