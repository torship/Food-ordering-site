import jwt from 'jsonwebtoken';

const authMiddleWare = async (req, res, next) => {
   try {
      // Read Authorization header (expected: 'Bearer <token>')
      const authHeader = req.headers && (req.headers.authorization || req.headers.Authorization);
      // Log header for debugging (will appear in server console)
      // eslint-disable-next-line no-console
      console.log('auth middleware - Authorization header:', authHeader);

      if (!authHeader || !authHeader.startsWith('Bearer ')) {
         return res.status(401).json({ success: false, message: 'Authorization required. Provide Bearer token.' });
      }

      const token = authHeader.split(' ')[1];
      // eslint-disable-next-line no-console
      console.log('auth middleware - token string length:', token ? token.length : 'no-token');

      if (!token || typeof token !== 'string') {
         return res.status(401).json({ success: false, message: 'Invalid token format.' });
      }

      const decoded = jwt.verify(token, process.env.jwt_SECRET);
      req.user = decoded.id;
      next();
   } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Auth middleware error:', error && error.message ? error.message : error);
      if (error.name === 'JsonWebTokenError') {
         return res.status(401).json({ success: false, message: 'Invalid token.' });
      }
      if (error.name === 'TokenExpiredError') {
         return res.status(401).json({ success: false, message: 'Token expired.' });
      }
      return res.status(500).json({ success: false, message: 'Authentication error.' });
   }
};

export default authMiddleWare;