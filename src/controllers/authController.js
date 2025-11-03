const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

exports.register = (req, res) => {
    const { username, password } = req.body;

    if (!username || !password)
        return res.status(400).json({ message: 'Username dan password wajib diisi' });

    db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error', err });
        if (results.length > 0)
        return res.status(400).json({ message: 'Username sudah terdaftar' });

        const hashed = bcrypt.hashSync(password, 10);
        db.query(
        'INSERT INTO users (username, password) VALUES (?, ?)',
        [username, hashed],
        (err2) => {
            if (err2) return res.status(500).json({ message: 'Gagal register', err2 });
            res.status(201).json({ message: 'Registrasi berhasil' });
        }
        );
    });
};

exports.login = (req, res) => {
    const { username, password } = req.body;

    db.query('SELECT * FROM users WHERE username = ?', [username], (err, results) => {
        if (err) return res.status(500).json({ message: 'Database error', err });
        if (results.length === 0)
        return res.status(400).json({ message: 'User tidak ditemukan' });

        const user = results[0];
        const validPass = bcrypt.compareSync(password, user.password);

        if (!validPass) return res.status(401).json({ message: 'Password salah' });

        const token = jwt.sign(
        { id: user.id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
        );

        res.json({ message: 'Login sukses', token });
    });
};
